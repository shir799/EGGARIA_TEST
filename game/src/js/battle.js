/**
 * EGGARIA - Battle System Engine
 * Version 1.0
 * 3v3 Turn-Based Auto-Battler
 */

// ===== TYPE EFFECTIVENESS CHART =====
const TYPE_CHART = {
    NEUTRAL: {},
    NATUR: { strong: ['WASSER', 'GESTEIN'], weak: ['FEUER'] },
    FEUER: { strong: ['NATUR', 'SCHLEIM'], weak: ['WASSER'] },
    WASSER: { strong: ['FEUER', 'GESTEIN'], weak: ['NATUR'] },
    ELEKTRO: { strong: ['WASSER', 'HIMMEL'], weak: ['GESTEIN'] },
    GESTEIN: { strong: ['FEUER', 'ELEKTRO'], weak: ['NATUR'] },
    DUNKEL: { strong: ['HIMMEL', 'ZEIT'], weak: ['NEUTRAL'] },
    HIMMEL: { strong: ['DUNKEL', 'NATUR'], weak: ['GESTEIN'] },
    SCHLEIM: { strong: [], weak: [] },
    ZEIT: {},
    MUTATION: {}
};

// ===== SKILL CLASS =====
class Skill {
    constructor(name, cost, power, type, target = 'SINGLE_ENEMY', effect = null) {
        this.name = name;
        this.cost = cost;
        this.power = power;
        this.type = type;
        this.target = target; // SINGLE_ENEMY, ALL_ENEMIES, SINGLE_ALLY, ALL_ALLIES, SELF
        this.effect = effect; // Function for special effects
    }
}

// ===== EGGO CLASS =====
class Eggo {
    constructor(name, type, stats, skills = []) {
        this.name = name;
        this.type = type; // Can be array for dual types
        this.maxHP = stats.HP;
        this.currentHP = stats.HP;
        this.baseATK = stats.ATK;
        this.baseDEF = stats.DEF;
        this.baseSPD = stats.SPD;
        this.baseFOKUS = stats.FOKUS;

        // Skills
        this.skills = skills;
        this.basicAttack = new Skill('Basic Attack', 0, 40, Array.isArray(type) ? type[0] : type, 'SINGLE_ENEMY');

        // Status effects
        this.buffs = [];
        this.debuffs = [];
        this.isAlive = true;

        // Combat tracking
        this.team = null; // 'PLAYER' or 'ENEMY'
    }

    // Get effective stats with buffs/debuffs
    getEffectiveATK() {
        let atk = this.baseATK;
        this.buffs.forEach(buff => {
            if (buff.stat === 'ATK') atk *= (1 + buff.value);
        });
        this.debuffs.forEach(debuff => {
            if (debuff.stat === 'ATK') atk *= (1 - debuff.value);
        });
        return Math.round(atk);
    }

    getEffectiveDEF() {
        let def = this.baseDEF;
        this.buffs.forEach(buff => {
            if (buff.stat === 'DEF') def *= (1 + buff.value);
        });
        this.debuffs.forEach(debuff => {
            if (debuff.stat === 'DEF') def *= (1 - debuff.value);
        });
        return Math.max(1, Math.round(def)); // Minimum 1
    }

    getEffectiveSPD() {
        let spd = this.baseSPD;
        this.buffs.forEach(buff => {
            if (buff.stat === 'SPD') spd *= (1 + buff.value);
        });
        this.debuffs.forEach(debuff => {
            if (debuff.stat === 'SPD') spd *= (1 - debuff.value);
        });
        return Math.round(spd);
    }

    getEffectiveFOKUS() {
        let fokus = this.baseFOKUS;
        this.buffs.forEach(buff => {
            if (buff.stat === 'FOKUS') fokus *= (1 + buff.value);
        });
        this.debuffs.forEach(debuff => {
            if (debuff.stat === 'FOKUS') fokus *= (1 - debuff.value);
        });
        return Math.round(fokus);
    }

    getCritChance() {
        const baseCrit = 0.05; // 5% base
        const fokusCrit = this.getEffectiveFOKUS() / 200;
        return baseCrit + fokusCrit;
    }

    takeDamage(damage) {
        this.currentHP = Math.max(0, this.currentHP - damage);
        if (this.currentHP <= 0) {
            this.isAlive = false;
        }
    }

    heal(amount) {
        this.currentHP = Math.min(this.maxHP, this.currentHP + amount);
    }

    addBuff(stat, value, duration) {
        this.buffs.push({ stat, value, duration });
    }

    addDebuff(stat, value, duration) {
        this.debuffs.push({ stat, value, duration });
    }

    tickEffects() {
        // Decrease duration
        this.buffs = this.buffs.filter(buff => {
            buff.duration--;
            return buff.duration > 0;
        });
        this.debuffs = this.debuffs.filter(debuff => {
            debuff.duration--;
            return debuff.duration > 0;
        });
    }

    isStunned() {
        return this.debuffs.some(d => d.stat === 'STUN');
    }
}

// ===== BATTLE MANAGER =====
class BattleManager {
    constructor(playerTeam, enemyTeam, onLog, onUpdate) {
        this.playerTeam = playerTeam.map(eggo => { eggo.team = 'PLAYER'; return eggo; });
        this.enemyTeam = enemyTeam.map(eggo => { eggo.team = 'ENEMY'; return eggo; });

        this.playerCrystals = 4;
        this.enemyCrystals = 4;
        this.maxCrystals = 12;
        this.crystalRefill = 4;

        this.round = 0;
        this.isRunning = false;
        this.winner = null;

        // Callbacks
        this.onLog = onLog || (() => {});
        this.onUpdate = onUpdate || (() => {});
    }

    log(message, type = 'normal') {
        this.onLog(message, type);
    }

    update() {
        this.onUpdate({
            playerTeam: this.playerTeam,
            enemyTeam: this.enemyTeam,
            playerCrystals: this.playerCrystals,
            enemyCrystals: this.enemyCrystals,
            round: this.round
        });
    }

    // Calculate type effectiveness
    getTypeMultiplier(attackType, defenderTypes) {
        let multiplier = 1.0;
        const types = Array.isArray(defenderTypes) ? defenderTypes : [defenderTypes];

        types.forEach(defType => {
            const chart = TYPE_CHART[attackType] || {};
            if (chart.strong && chart.strong.includes(defType)) {
                multiplier *= 1.5;
            } else if (chart.weak && chart.weak.includes(defType)) {
                multiplier *= 0.75;
            }
        });

        return multiplier;
    }

    // Calculate damage
    calculateDamage(attacker, defender, skill) {
        const atk = attacker.getEffectiveATK();
        const def = defender.getEffectiveDEF();
        const power = skill.power;
        const typeMultiplier = this.getTypeMultiplier(skill.type, defender.type);

        // Base damage formula: (ATK / DEF) * POWER * TYPE
        let rawDamage = (atk / def) * power * typeMultiplier;

        // Random variance (0.85 to 1.15)
        const variance = 0.85 + Math.random() * 0.3;
        rawDamage *= variance;

        // Critical hit
        const critChance = attacker.getCritChance();
        const isCrit = Math.random() < critChance;
        if (isCrit) {
            rawDamage *= 1.5;
        }

        const finalDamage = Math.round(rawDamage);

        return { damage: finalDamage, isCrit, typeMultiplier };
    }

    // Get turn order (by SPEED, highest first)
    getTurnOrder() {
        const allEggos = [...this.playerTeam, ...this.enemyTeam].filter(e => e.isAlive);

        // Sort by effective SPEED, descending
        return allEggos.sort((a, b) => {
            const speedDiff = b.getEffectiveSPD() - a.getEffectiveSPD();
            if (speedDiff !== 0) return speedDiff;
            // Tie breaker: random
            return Math.random() - 0.5;
        });
    }

    // AI decision making
    chooseAction(eggo) {
        const crystals = eggo.team === 'PLAYER' ? this.playerCrystals : this.enemyCrystals;

        // Try to use a skill if we have enough crystals
        for (const skill of eggo.skills) {
            if (skill.cost <= crystals) {
                return { type: 'SKILL', skill };
            }
        }

        // Fall back to basic attack
        return { type: 'BASIC', skill: eggo.basicAttack };
    }

    // Choose target (lowest HP enemy)
    chooseTarget(attacker, skill) {
        const enemies = attacker.team === 'PLAYER' ? this.enemyTeam : this.playerTeam;
        const aliveEnemies = enemies.filter(e => e.isAlive);

        if (aliveEnemies.length === 0) return null;

        // Target lowest HP percentage
        return aliveEnemies.reduce((lowest, current) => {
            const currentPercent = current.currentHP / current.maxHP;
            const lowestPercent = lowest.currentHP / lowest.maxHP;
            return currentPercent < lowestPercent ? current : lowest;
        });
    }

    // Execute a turn
    async executeTurn(eggo, delay = 800) {
        if (!eggo.isAlive) return;

        // Check if stunned
        if (eggo.isStunned()) {
            this.log(`${eggo.name} is stunned and cannot act!`, 'status');
            await this.sleep(delay);
            return;
        }

        const action = this.chooseAction(eggo);
        const skill = action.skill;

        // Handle healing skills
        if (skill.name === 'Sanftes Leuchten') {
            // Find ally with lowest HP
            const allies = eggo.team === 'PLAYER' ? this.playerTeam : this.enemyTeam;
            const aliveAllies = allies.filter(e => e.isAlive);
            const target = aliveAllies.reduce((lowest, current) => {
                const currentPercent = current.currentHP / current.maxHP;
                const lowestPercent = lowest.currentHP / lowest.maxHP;
                return currentPercent < lowestPercent ? current : lowest;
            });

            const healAmount = Math.round(target.maxHP * 0.25);
            target.heal(healAmount);

            // Spend crystals
            if (eggo.team === 'PLAYER') {
                this.playerCrystals -= skill.cost;
            } else {
                this.enemyCrystals -= skill.cost;
            }

            this.log(`${eggo.name} uses ${skill.name}!`, 'skill');
            this.log(`${target.name} heals for ${healAmount} HP!`, 'heal');
            this.update();
            await this.sleep(delay);
            return;
        }

        // Attack skill
        const target = this.chooseTarget(eggo, skill);
        if (!target) return;

        const { damage, isCrit, typeMultiplier } = this.calculateDamage(eggo, target, skill);

        // Spend crystals
        if (eggo.team === 'PLAYER') {
            this.playerCrystals -= skill.cost;
        } else {
            this.enemyCrystals -= skill.cost;
        }

        // Log action
        if (action.type === 'SKILL') {
            this.log(`${eggo.name} uses ${skill.name}!`, 'skill');
        } else {
            this.log(`${eggo.name} uses Basic Attack!`, 'normal');
        }

        // Apply damage
        target.takeDamage(damage);

        // Log damage
        let damageMsg = `${target.name} takes ${damage} damage!`;
        if (isCrit) damageMsg += ' CRITICAL HIT!';
        if (typeMultiplier > 1.0) damageMsg += ' Super effective!';
        if (typeMultiplier < 1.0) damageMsg += ' Not very effective...';

        this.log(damageMsg, isCrit ? 'crit' : 'damage');

        if (!target.isAlive) {
            this.log(`${target.name} fainted!`, 'death');
        }

        // Apply skill effects
        if (skill.effect) {
            skill.effect(eggo, target, this);
        }

        this.update();
        await this.sleep(delay);
    }

    // Check win condition
    checkWinner() {
        const playerAlive = this.playerTeam.some(e => e.isAlive);
        const enemyAlive = this.enemyTeam.some(e => e.isAlive);

        if (!playerAlive) return 'ENEMY';
        if (!enemyAlive) return 'PLAYER';
        return null;
    }

    // Sleep utility
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Execute one round
    async executeRound() {
        this.round++;

        // Refill crystals
        this.playerCrystals = Math.min(this.maxCrystals, this.playerCrystals + this.crystalRefill);
        this.enemyCrystals = Math.min(this.maxCrystals, this.enemyCrystals + this.crystalRefill);

        this.log(`\n===== ROUND ${this.round} =====`, 'round');
        this.log(`Crystals refilled! Player: ${this.playerCrystals} | Enemy: ${this.enemyCrystals}`, 'info');
        this.update();
        await this.sleep(500);

        // Get turn order
        const turnOrder = this.getTurnOrder();

        // Execute turns
        for (const eggo of turnOrder) {
            if (!this.isRunning) return;

            await this.executeTurn(eggo);

            // Check for winner after each turn
            const winner = this.checkWinner();
            if (winner) {
                this.winner = winner;
                return;
            }
        }

        // End of round: tick effects
        [...this.playerTeam, ...this.enemyTeam].forEach(eggo => {
            if (eggo.isAlive) {
                eggo.tickEffects();
            }
        });
    }

    // Start the battle
    async startBattle() {
        this.isRunning = true;
        this.log('===== BATTLE START! =====', 'round');
        this.update();
        await this.sleep(1000);

        while (this.isRunning && !this.winner) {
            await this.executeRound();

            // Check winner
            const winner = this.checkWinner();
            if (winner) {
                this.winner = winner;
                this.isRunning = false;

                await this.sleep(500);
                if (winner === 'PLAYER') {
                    this.log('\n===== VICTORY! =====', 'victory');
                } else {
                    this.log('\n===== DEFEAT! =====', 'defeat');
                }
                this.update();
                break;
            }

            // Safety: max 20 rounds
            if (this.round >= 20) {
                this.log('\n===== BATTLE TIMEOUT =====', 'info');
                this.isRunning = false;
                break;
            }

            await this.sleep(800);
        }
    }

    stopBattle() {
        this.isRunning = false;
    }
}

// ===== EGGO FACTORY =====
class EggoFactory {
    static createPobbly() {
        const schalenstoss = new Skill('Schalenstoß', 3, 65, 'SCHLEIM', 'SINGLE_ENEMY', (attacker, target, battle) => {
            // 20% chance to reduce DEF
            if (Math.random() < 0.2) {
                target.addDebuff('DEF', 0.2, 2);
                battle.log(`${target.name}'s DEF decreased!`, 'status');
            }
        });

        return new Eggo('Pobbly', 'SCHLEIM',
            { HP: 300, ATK: 20, DEF: 20, SPD: 15, FOKUS: 15 },
            [schalenstoss]
        );
    }

    static createGlimmu() {
        const funkenzwick = new Skill('Funkenzwick', 3, 60, 'ELEKTRO', 'SINGLE_ENEMY', (attacker, target, battle) => {
            // 25% chance to slow
            if (Math.random() < 0.25) {
                target.addDebuff('SPD', 0.3, 1);
                battle.log(`${target.name} is slowed!`, 'status');
            }
        });

        return new Eggo('Glimmu', 'ELEKTRO',
            { HP: 250, ATK: 20, DEF: 15, SPD: 25, FOKUS: 15 },
            [funkenzwick]
        );
    }

    static createLumifell() {
        const sanftesLeuchten = new Skill('Sanftes Leuchten', 3, 0, 'NATUR', 'SINGLE_ALLY');

        return new Eggo('Lumifell', 'NATUR',
            { HP: 300, ATK: 15, DEF: 20, SPD: 15, FOKUS: 20 },
            [sanftesLeuchten]
        );
    }

    static createRandal() {
        const schaleHoch = new Skill('Schale hoch!', 3, 55, 'GESTEIN', 'SINGLE_ENEMY', (attacker, target, battle) => {
            // 30% chance to DEF buff self
            if (Math.random() < 0.3) {
                attacker.addBuff('DEF', 0.3, 2);
                battle.log(`${attacker.name}'s DEF increased!`, 'status');
            }
        });

        return new Eggo('Randal', 'GESTEIN',
            { HP: 400, ATK: 15, DEF: 25, SPD: 10, FOKUS: 10 },
            [schaleHoch]
        );
    }
}

// Export for use in HTML
if (typeof window !== 'undefined') {
    window.BattleManager = BattleManager;
    window.Eggo = Eggo;
    window.Skill = Skill;
    window.EggoFactory = EggoFactory;
}
