/**
 * PLAYER EGGO COLLECTION MANAGER
 * Manages player's owned Eggos, teams, and tokens
 */

class PlayerEggo {
    constructor(speciesId, level = 1, xp = 0, uniqueId = null) {
        this.uniqueId = uniqueId || this.generateUniqueId();
        this.speciesId = speciesId;
        this.level = level;
        this.xp = xp;
        this.currentStats = null; // Will be calculated dynamically
    }

    generateUniqueId() {
        return `eggo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Calculate XP required for a specific level
     * Formula: XP_required(level) = 100 * (level ^ 1.5)
     */
    static getXPRequired(level) {
        return Math.round(100 * Math.pow(level, 1.5));
    }

    /**
     * Get XP required to reach next level
     */
    getXPToNextLevel() {
        return PlayerEggo.getXPRequired(this.level + 1);
    }

    /**
     * Get current XP progress as percentage
     */
    getXPProgress() {
        const required = this.getXPToNextLevel();
        return Math.min(100, (this.xp / required) * 100);
    }

    /**
     * Add XP and handle level ups
     * Returns array of level up events
     */
    gainXP(amount, database) {
        this.xp += amount;
        const levelUps = [];

        // Check for level ups
        while (this.xp >= this.getXPToNextLevel() && this.level < 100) {
            this.xp -= this.getXPToNextLevel();
            this.level++;

            // Recalculate stats
            this.updateStats(database);

            levelUps.push({
                level: this.level,
                newStats: { ...this.currentStats }
            });
        }

        return levelUps;
    }

    /**
     * Update current stats based on level
     */
    updateStats(database) {
        this.currentStats = database.calculateStatsAtLevel(this.speciesId, this.level);
    }

    /**
     * Get species data
     */
    getSpeciesData(database) {
        return database.getEggoById(this.speciesId);
    }

    /**
     * Serialize to JSON
     */
    toJSON() {
        return {
            uniqueId: this.uniqueId,
            speciesId: this.speciesId,
            level: this.level,
            xp: this.xp
        };
    }

    /**
     * Deserialize from JSON
     */
    static fromJSON(data) {
        return new PlayerEggo(
            data.speciesId,
            data.level,
            data.xp,
            data.uniqueId
        );
    }
}

class PlayerCollection {
    constructor(database, maxInventory = 100, maxTeamSize = 3) {
        this.database = database;
        this.maxInventory = maxInventory;
        this.maxTeamSize = maxTeamSize;

        // Collection storage
        this.inventory = new Map(); // uniqueId -> PlayerEggo
        this.team = []; // Array of uniqueIds (max 3)
        this.tokens = new Map(); // speciesId -> token count

        console.log('✓ Player Collection initialized');
    }

    /**
     * Add an Eggo to inventory
     */
    addEggo(playerEggo) {
        if (this.inventory.size >= this.maxInventory) {
            throw new Error('Inventory full! Max 100 Eggos.');
        }

        // Update stats before adding
        playerEggo.updateStats(this.database);

        this.inventory.set(playerEggo.uniqueId, playerEggo);
        console.log(`✓ Added ${this.database.getEggoById(playerEggo.speciesId).name} (L${playerEggo.level})`);

        return playerEggo.uniqueId;
    }

    /**
     * Remove an Eggo from inventory
     */
    removeEggo(uniqueId) {
        // Remove from team if present
        const teamIndex = this.team.indexOf(uniqueId);
        if (teamIndex !== -1) {
            this.team.splice(teamIndex, 1);
        }

        // Remove from inventory
        return this.inventory.delete(uniqueId);
    }

    /**
     * Release an Eggo and gain tokens
     */
    releaseEggo(uniqueId) {
        const eggo = this.inventory.get(uniqueId);
        if (!eggo) {
            throw new Error('Eggo not found in inventory');
        }

        const species = eggo.getSpeciesData(this.database);
        const tokensGained = this.database.calculateReleaseTokens(eggo.speciesId, eggo.level);

        // Add tokens
        const currentTokens = this.tokens.get(eggo.speciesId) || 0;
        this.tokens.set(eggo.speciesId, currentTokens + tokensGained);

        // Remove from inventory
        this.removeEggo(uniqueId);

        console.log(`✓ Released ${species.name} (L${eggo.level}) → +${tokensGained} ${species.name} tokens`);

        return {
            speciesName: species.name,
            tokensGained: tokensGained,
            totalTokens: this.tokens.get(eggo.speciesId)
        };
    }

    /**
     * Convert tokens to XP
     * 1 Token = 500 XP
     */
    convertTokensToXP(speciesId, tokenAmount, targetEggoId) {
        const currentTokens = this.tokens.get(speciesId) || 0;

        if (tokenAmount > currentTokens) {
            throw new Error('Not enough tokens');
        }

        const targetEggo = this.inventory.get(targetEggoId);
        if (!targetEggo) {
            throw new Error('Target Eggo not found');
        }

        // Deduct tokens
        this.tokens.set(speciesId, currentTokens - tokenAmount);

        // Add XP (1 token = 500 XP)
        const xpGained = tokenAmount * 500;
        const levelUps = targetEggo.gainXP(xpGained, this.database);

        return {
            xpGained,
            levelUps,
            tokensRemaining: this.tokens.get(speciesId)
        };
    }

    /**
     * Add Eggo to team
     */
    addToTeam(uniqueId) {
        if (this.team.length >= this.maxTeamSize) {
            throw new Error(`Team full! Max ${this.maxTeamSize} Eggos.`);
        }

        if (!this.inventory.has(uniqueId)) {
            throw new Error('Eggo not in inventory');
        }

        if (this.team.includes(uniqueId)) {
            throw new Error('Eggo already in team');
        }

        this.team.push(uniqueId);
        console.log('✓ Added to team');
    }

    /**
     * Remove Eggo from team
     */
    removeFromTeam(uniqueId) {
        const index = this.team.indexOf(uniqueId);
        if (index !== -1) {
            this.team.splice(index, 1);
            console.log('✓ Removed from team');
        }
    }

    /**
     * Get team Eggos
     */
    getTeam() {
        return this.team.map(id => this.inventory.get(id)).filter(e => e);
    }

    /**
     * Get all inventory Eggos as array
     */
    getAllEggos() {
        return Array.from(this.inventory.values());
    }

    /**
     * Award XP from battle
     * Formula: 50 * enemy_level
     */
    awardBattleXP(enemyLevel) {
        const xpAmount = 50 * enemyLevel;
        const results = [];

        this.team.forEach(uniqueId => {
            const eggo = this.inventory.get(uniqueId);
            if (eggo) {
                const levelUps = eggo.gainXP(xpAmount, this.database);
                results.push({
                    eggo,
                    xpGained: xpAmount,
                    levelUps
                });
            }
        });

        return results;
    }

    /**
     * Get token count for species
     */
    getTokens(speciesId) {
        return this.tokens.get(speciesId) || 0;
    }

    /**
     * Get all tokens
     */
    getAllTokens() {
        return Array.from(this.tokens.entries()).map(([speciesId, count]) => ({
            species: this.database.getEggoById(speciesId),
            count
        }));
    }

    /**
     * Save collection to localStorage
     */
    saveToStorage() {
        const data = {
            inventory: Array.from(this.inventory.values()).map(e => e.toJSON()),
            team: this.team,
            tokens: Array.from(this.tokens.entries())
        };

        localStorage.setItem('eggaria_collection', JSON.stringify(data));
        console.log('✓ Collection saved to localStorage');
    }

    /**
     * Load collection from localStorage
     */
    loadFromStorage() {
        const data = localStorage.getItem('eggaria_collection');
        if (!data) {
            console.log('No saved collection found');
            return false;
        }

        const parsed = JSON.parse(data);

        // Clear current data
        this.inventory.clear();
        this.team = [];
        this.tokens.clear();

        // Restore inventory
        parsed.inventory.forEach(eggoData => {
            const eggo = PlayerEggo.fromJSON(eggoData);
            eggo.updateStats(this.database);
            this.inventory.set(eggo.uniqueId, eggo);
        });

        // Restore team
        this.team = parsed.team || [];

        // Restore tokens
        if (parsed.tokens) {
            parsed.tokens.forEach(([speciesId, count]) => {
                this.tokens.set(speciesId, count);
            });
        }

        console.log(`✓ Collection loaded: ${this.inventory.size} Eggos, ${this.team.length} in team`);
        return true;
    }

    /**
     * Clear all data
     */
    clearAll() {
        this.inventory.clear();
        this.team = [];
        this.tokens.clear();
        localStorage.removeItem('eggaria_collection');
        console.log('✓ Collection cleared');
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PlayerEggo, PlayerCollection };
}
