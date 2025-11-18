/**
 * EGGO MANAGER
 * Main interface for the Eggo management system
 * Combines database and player collection with UI updates
 */

class EggoManager {
    constructor() {
        this.database = null;
        this.collection = null;
        this.uiCallbacks = {
            onCollectionUpdate: null,
            onTeamUpdate: null,
            onLevelUp: null
        };
    }

    /**
     * Initialize the manager with database
     */
    async initialize(databasePath = '/data/eggos_database.json') {
        try {
            // Load database
            const response = await fetch(databasePath);
            const databaseJson = await response.json();

            this.database = new EggoDatabase(databaseJson);
            this.collection = new PlayerCollection(this.database);

            // Validate calculations
            this.database.validateCalculations();

            // Try to load saved data
            this.collection.loadFromStorage();

            console.log('✓ Eggo Manager initialized');
            return true;
        } catch (error) {
            console.error('Failed to initialize Eggo Manager:', error);
            return false;
        }
    }

    /**
     * Initialize with pre-loaded database JSON
     */
    initializeWithData(databaseJson) {
        this.database = new EggoDatabase(databaseJson);
        this.collection = new PlayerCollection(this.database);
        this.database.validateCalculations();
        this.collection.loadFromStorage();
        console.log('✓ Eggo Manager initialized with data');
    }

    /**
     * Register UI callback
     */
    on(event, callback) {
        this.uiCallbacks[event] = callback;
    }

    /**
     * Trigger UI update
     */
    triggerUpdate(event, data) {
        if (this.uiCallbacks[event]) {
            this.uiCallbacks[event](data);
        }
    }

    /**
     * Add an Eggo to collection
     */
    addEggo(speciesName, level = 1) {
        const species = this.database.getEggoByName(speciesName);
        if (!species) {
            throw new Error(`Species "${speciesName}" not found`);
        }

        const playerEggo = new PlayerEggo(species.id, level);
        const uniqueId = this.collection.addEggo(playerEggo);

        this.collection.saveToStorage();
        this.triggerUpdate('onCollectionUpdate', this.collection);

        return uniqueId;
    }

    /**
     * Release an Eggo
     */
    releaseEggo(uniqueId) {
        const result = this.collection.releaseEggo(uniqueId);
        this.collection.saveToStorage();
        this.triggerUpdate('onCollectionUpdate', this.collection);
        return result;
    }

    /**
     * Add to team
     */
    addToTeam(uniqueId) {
        this.collection.addToTeam(uniqueId);
        this.collection.saveToStorage();
        this.triggerUpdate('onTeamUpdate', this.collection);
    }

    /**
     * Remove from team
     */
    removeFromTeam(uniqueId) {
        this.collection.removeFromTeam(uniqueId);
        this.collection.saveToStorage();
        this.triggerUpdate('onTeamUpdate', this.collection);
    }

    /**
     * Give XP to an Eggo
     */
    giveXP(uniqueId, amount) {
        const eggo = this.collection.inventory.get(uniqueId);
        if (!eggo) {
            throw new Error('Eggo not found');
        }

        const levelUps = eggo.gainXP(amount, this.database);
        this.collection.saveToStorage();

        if (levelUps.length > 0) {
            this.triggerUpdate('onLevelUp', { eggo, levelUps });
        }

        this.triggerUpdate('onCollectionUpdate', this.collection);

        return levelUps;
    }

    /**
     * Award battle XP to team
     */
    awardBattleXP(enemyLevel) {
        const results = this.collection.awardBattleXP(enemyLevel);
        this.collection.saveToStorage();

        results.forEach(result => {
            if (result.levelUps.length > 0) {
                this.triggerUpdate('onLevelUp', result);
            }
        });

        this.triggerUpdate('onCollectionUpdate', this.collection);

        return results;
    }

    /**
     * Convert tokens to XP
     */
    convertTokensToXP(speciesId, tokenAmount, targetEggoId) {
        const result = this.collection.convertTokensToXP(speciesId, tokenAmount, targetEggoId);
        this.collection.saveToStorage();

        if (result.levelUps.length > 0) {
            const eggo = this.collection.inventory.get(targetEggoId);
            this.triggerUpdate('onLevelUp', { eggo, levelUps: result.levelUps });
        }

        this.triggerUpdate('onCollectionUpdate', this.collection);

        return result;
    }

    /**
     * Get all Eggos in inventory
     */
    getInventory() {
        return this.collection.getAllEggos();
    }

    /**
     * Get current team
     */
    getTeam() {
        return this.collection.getTeam();
    }

    /**
     * Get all tokens
     */
    getTokens() {
        return this.collection.getAllTokens();
    }

    /**
     * Clear all data
     */
    clearAll() {
        this.collection.clearAll();
        this.triggerUpdate('onCollectionUpdate', this.collection);
        this.triggerUpdate('onTeamUpdate', this.collection);
    }

    /**
     * Get stats for display
     */
    getStats() {
        return {
            totalEggos: this.collection.inventory.size,
            teamSize: this.collection.team.length,
            totalTokenTypes: this.collection.tokens.size,
            speciesDiscovered: new Set(
                this.collection.getAllEggos().map(e => e.speciesId)
            ).size
        };
    }
}

// Create global instance
const eggoManager = new EggoManager();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EggoManager;
}
