/**
 * EGGO DATABASE MANAGER
 * Read-only database for all 46 Eggos with stat calculations
 */

class EggoDatabase {
    constructor(databaseJson) {
        this.rarityConfig = databaseJson.rarity_config;
        this.eggosMap = new Map();

        // Build efficient lookup maps
        databaseJson.eggos.forEach(eggo => {
            this.eggosMap.set(eggo.id, eggo);
        });

        console.log(`✓ Eggo Database loaded: ${this.eggosMap.size} species`);
    }

    /**
     * Get Eggo species data by ID
     */
    getEggoById(id) {
        return this.eggosMap.get(id);
    }

    /**
     * Get Eggo species data by name
     */
    getEggoByName(name) {
        for (let eggo of this.eggosMap.values()) {
            if (eggo.name.toLowerCase() === name.toLowerCase()) {
                return eggo;
            }
        }
        return null;
    }

    /**
     * Get all Eggos
     */
    getAllEggos() {
        return Array.from(this.eggosMap.values());
    }

    /**
     * Get rarity configuration
     */
    getRarityConfig(rarity) {
        return this.rarityConfig[rarity];
    }

    /**
     * Calculate stat at specific level
     * Formula: Stat(Level) = round(Stat(1) * (1 + growth * (Level - 1)))
     */
    calculateStat(baseStat, rarity, level) {
        const growth = this.rarityConfig[rarity].growth;
        return Math.round(baseStat * (1 + growth * (level - 1)));
    }

    /**
     * Calculate all stats for an Eggo at a specific level
     */
    calculateStatsAtLevel(eggoId, level) {
        const eggo = this.getEggoById(eggoId);
        if (!eggo) return null;

        const stats = {};
        for (let statName in eggo.stats_l1) {
            stats[statName] = this.calculateStat(
                eggo.stats_l1[statName],
                eggo.rarity,
                level
            );
        }

        return stats;
    }

    /**
     * Get base token value for rarity
     */
    getBaseTokens(rarity) {
        const tokensByRarity = {
            'COM': 10,
            'UNC': 25,
            'RAR': 50,
            'EPIC': 100,
            'LEG': 200,
            'MYTH': 300
        };
        return tokensByRarity[rarity] || 10;
    }

    /**
     * Calculate tokens gained from releasing an Eggo
     * Formula: Tokens = base_token(rarity) * (1 + level/100)
     */
    calculateReleaseTokens(eggoId, level) {
        const eggo = this.getEggoById(eggoId);
        if (!eggo) return 0;

        const baseTokens = this.getBaseTokens(eggo.rarity);
        return Math.round(baseTokens * (1 + level / 100));
    }

    /**
     * Validate stat calculations against provided level 15 data
     */
    validateCalculations() {
        let errors = [];

        this.eggosMap.forEach(eggo => {
            if (eggo.stats_l15) {
                const calculated = this.calculateStatsAtLevel(eggo.id, 15);

                for (let stat in eggo.stats_l15) {
                    const expected = eggo.stats_l15[stat];
                    const actual = calculated[stat];

                    if (Math.abs(expected - actual) > 1) { // Allow 1 point rounding difference
                        errors.push(
                            `${eggo.name} L15 ${stat}: expected ${expected}, got ${actual}`
                        );
                    }
                }
            }
        });

        if (errors.length > 0) {
            console.warn('Validation errors:', errors);
            return false;
        }

        console.log('✓ Stat calculation validation passed');
        return true;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EggoDatabase;
}
