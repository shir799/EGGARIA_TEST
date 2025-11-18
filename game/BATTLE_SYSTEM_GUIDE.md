# EGGARIA - Battle System Integration Guide

## Overview

The EGGARIA Battle System is a complete 3v3 turn-based auto-battler implementation with:
- Crystal resource management
- Speed-based turn order
- Type effectiveness system
- Damage calculation with variance and crits
- Status effects (buffs/debuffs)
- Healing and support skills
- Auto-battle AI
- Real-time UI updates
- Battle log system

---

## Files Structure

```
game/
├── battle.html              # 1v1 test battle (Pobbly vs Randal)
├── battle-3v3.html          # 3v3 test battle (Full team battle)
└── src/
    ├── js/
    │   └── battle.js        # Battle engine (all classes and logic)
    └── css/
        └── battle.css       # Battle UI styles
```

---

## Quick Start

### Running the Battle System

1. **Open the test page:**
   ```bash
   # Navigate to game directory
   cd /home/user/EGGARIA_TEST/game

   # Open in browser (use a local server)
   python3 -m http.server 8000
   ```

2. **Access in browser:**
   - 1v1 Battle: `http://localhost:8000/battle.html`
   - 3v3 Battle: `http://localhost:8000/battle-3v3.html`

3. **Click "Start Battle"** and watch the auto-battle unfold!

---

## Core Classes

### 1. Skill Class
Represents a skill/attack with properties:

```javascript
const skill = new Skill(
    'Schalenstoß',      // name
    3,                  // crystal cost
    65,                 // power
    'SCHLEIM',          // type
    'SINGLE_ENEMY',     // target type
    effectFunction      // optional effect callback
);
```

**Target Types:**
- `SINGLE_ENEMY` - One enemy
- `ALL_ENEMIES` - All enemies (AoE)
- `SINGLE_ALLY` - One ally
- `ALL_ALLIES` - All allies
- `SELF` - Self only

### 2. Eggo Class
Represents an Eggo with stats and skills:

```javascript
const eggo = new Eggo(
    'Pobbly',           // name
    'SCHLEIM',          // type (or array for dual types)
    {                   // stats
        HP: 300,
        ATK: 20,
        DEF: 20,
        SPD: 15,
        FOKUS: 15
    },
    [skill1, skill2]    // skills array
);
```

**Key Methods:**
- `getEffectiveATK()` - Get ATK with buffs/debuffs
- `getEffectiveDEF()` - Get DEF with buffs/debuffs
- `getEffectiveSPD()` - Get SPD with buffs/debuffs
- `getCritChance()` - Calculate crit chance from FOKUS
- `takeDamage(amount)` - Apply damage
- `heal(amount)` - Heal HP
- `addBuff(stat, value, duration)` - Add buff
- `addDebuff(stat, value, duration)` - Add debuff

### 3. BattleManager Class
Manages the entire battle:

```javascript
const battle = new BattleManager(
    playerTeam,         // Array of 1-3 Eggos
    enemyTeam,          // Array of 1-3 Eggos
    logCallback,        // Function(message, type)
    updateCallback      // Function(state)
);

// Start the battle
await battle.startBattle();
```

---

## Creating Custom Eggos

### Using the Factory Pattern

```javascript
// Example: Creating a custom Eggo
class EggoFactory {
    static createCustomEggo() {
        // Define skill with effect
        const customSkill = new Skill(
            'Power Strike',
            4,              // Cost: 4 crystals
            75,             // Power: 75
            'GESTEIN',      // Type: GESTEIN
            'SINGLE_ENEMY',
            (attacker, target, battle) => {
                // 30% chance to reduce target DEF
                if (Math.random() < 0.3) {
                    target.addDebuff('DEF', 0.25, 2);
                    battle.log(`${target.name}'s DEF decreased!`, 'status');
                }
            }
        );

        return new Eggo(
            'CustomEggo',
            'GESTEIN',
            { HP: 350, ATK: 25, DEF: 22, SPD: 18, FOKUS: 12 },
            [customSkill]
        );
    }
}
```

### Dual-Type Eggos

```javascript
const dualTypeEggo = new Eggo(
    'Pobshow',
    ['SCHLEIM', 'MUTATION'],  // Array for dual types
    { HP: 400, ATK: 48, DEF: 24, SPD: 24, FOKUS: 24 },
    [mutationSkill]
);
```

---

## Implementing Custom Skills

### Damage Skill with Effect

```javascript
const bleedSkill = new Skill(
    'Klingenschnitt',
    3,
    70,
    'GESTEIN',
    'SINGLE_ENEMY',
    (attacker, target, battle) => {
        // 20% chance to apply bleed
        if (Math.random() < 0.2) {
            // Note: DoT system not fully implemented yet
            // This is a placeholder for future expansion
            battle.log(`${target.name} is bleeding!`, 'status');
        }
    }
);
```

### Healing Skill

```javascript
const healSkill = new Skill(
    'Sanftes Leuchten',
    3,
    0,              // Power 0 for healing skills
    'NATUR',
    'SINGLE_ALLY'
    // Note: Healing is handled specially in executeTurn()
);
```

### Buff/Debuff Skill

```javascript
const buffSkill = new Skill(
    'Power Up',
    2,
    0,
    'NEUTRAL',
    'SELF',
    (attacker, target, battle) => {
        // +30% ATK for 2 rounds
        attacker.addBuff('ATK', 0.30, 2);
        battle.log(`${attacker.name}'s ATK increased!`, 'status');
    }
);
```

---

## Battle Flow

### 1. Battle Start
```
- Initialize crystal pools (4 each)
- Display teams
- Round 0
```

### 2. Each Round
```
1. Refill crystals (+4, max 12)
2. Calculate turn order (by SPEED)
3. For each Eggo in turn order:
   a. Check if stunned (skip if true)
   b. AI chooses action (skill or basic attack)
   c. AI chooses target (lowest HP enemy)
   d. Calculate damage/heal
   e. Apply effects
   f. Update UI
   g. Check win condition
4. Tick down buff/debuff durations
5. Check win condition
6. If no winner, next round
```

### 3. Battle End
```
- Display VICTORY or DEFEAT
- Show results overlay
- Enable reset button
```

---

## AI Logic

### Action Selection
```javascript
// Priority order:
1. Try to use highest-cost skill affordable
2. If not enough crystals, use basic attack
```

### Target Selection
```javascript
// For damage skills:
- Target enemy with lowest HP percentage

// For healing skills:
- Target ally with lowest HP percentage
```

### Future Enhancements
- Type matchup consideration
- Threat-based targeting
- Crystal conservation strategies
- CC priority targeting

---

## Damage Formula

```javascript
// 1. Base damage
RAW = (ATK_attacker / DEF_defender) * SKILL_POWER * TYPE_MULTIPLIER

// 2. Random variance (±15%)
ACTUAL = RAW * random(0.85, 1.15)

// 3. Critical hit (+50%)
if (crit):
    ACTUAL *= 1.5

// 4. Round and apply
finalDamage = Math.round(ACTUAL)
```

### Type Effectiveness
- **Super Effective:** 1.5x damage
- **Neutral:** 1.0x damage
- **Not Very Effective:** 0.75x damage

### Critical Hit
```javascript
BASE_CRIT = 5%
FOKUS_BONUS = FOKUS / 200
TOTAL_CRIT = BASE_CRIT + FOKUS_BONUS

// Example:
// FOKUS = 20 → Crit = 5% + 10% = 15%
// FOKUS = 40 → Crit = 5% + 20% = 25%
```

---

## UI Integration

### Callbacks

The BattleManager uses two callbacks for UI updates:

```javascript
// Log callback - called for battle events
function onLog(message, type) {
    // type: 'normal', 'skill', 'damage', 'crit', 'heal',
    //       'status', 'death', 'victory', 'defeat', 'info', 'round'
    console.log(`[${type}] ${message}`);
}

// Update callback - called when state changes
function onUpdate(state) {
    // state contains:
    // - playerTeam: Array of Eggos
    // - enemyTeam: Array of Eggos
    // - playerCrystals: Number
    // - enemyCrystals: Number
    // - round: Number

    updateUIElements(state);
}
```

### HTML Integration Example

```javascript
const battle = new BattleManager(
    playerTeam,
    enemyTeam,
    (message, type) => addLogEntry(message, type),
    (state) => updateBattleUI(state)
);

await battle.startBattle();
```

---

## Customization

### Adjusting Battle Speed

Modify the delay in `executeTurn()`:

```javascript
// In battle.js, line ~370
await this.executeTurn(eggo, 800); // Change 800ms to desired speed
```

### Crystal Settings

```javascript
// In BattleManager constructor
this.playerCrystals = 4;      // Starting crystals
this.crystalRefill = 4;       // Crystals per round
this.maxCrystals = 12;        // Maximum cap
```

### Turn Order Ties

```javascript
// In getTurnOrder(), currently random
// You can modify to use:
// - Original position
// - FOKUS stat
// - Team priority
```

---

## Extending the System

### Adding New Status Effects

1. **Create effect in Eggo class:**
```javascript
addPoison(duration) {
    this.debuffs.push({
        stat: 'POISON',
        value: 0.03,  // 3% maxHP per round
        duration
    });
}
```

2. **Apply in skill effect:**
```javascript
const poisonSkill = new Skill(
    'Toxic Strike',
    3, 65, 'NATUR', 'SINGLE_ENEMY',
    (attacker, target, battle) => {
        if (Math.random() < 0.4) {
            target.addPoison(3);
            battle.log(`${target.name} is poisoned!`, 'status');
        }
    }
);
```

3. **Handle in end-of-round:**
```javascript
// In BattleManager.executeRound(), after turn loop
this.applyDoTs();  // New method to handle poison, burn, etc.
```

### Adding AoE Skills

```javascript
const aoeSkill = new Skill(
    'Earthquake',
    5, 50, 'GESTEIN', 'ALL_ENEMIES'
);

// In BattleManager.executeTurn(), add AoE handling:
if (skill.target === 'ALL_ENEMIES') {
    const enemies = eggo.team === 'PLAYER' ? this.enemyTeam : this.playerTeam;
    enemies.filter(e => e.isAlive).forEach(target => {
        // Apply damage to each
    });
}
```

---

## Testing

### Test Scenarios

1. **1v1 Basic Battle:**
   - Open `battle.html`
   - Pobbly vs Randal
   - Tests basic damage, skills, crystal management

2. **3v3 Full Battle:**
   - Open `battle-3v3.html`
   - All starters vs 3 Randals
   - Tests turn order, healing, team dynamics

3. **Custom Teams:**
```javascript
// Create custom test in browser console
const myTeam = [
    EggoFactory.createGlimmu(),
    EggoFactory.createGlimmu(),
    EggoFactory.createGlimmu()
];

const enemyTeam = [
    EggoFactory.createPobbly(),
    EggoFactory.createLumifell(),
    EggoFactory.createRandal()
];

const testBattle = new BattleManager(myTeam, enemyTeam, console.log, console.log);
await testBattle.startBattle();
```

---

## Known Limitations & Future Work

### Current Limitations
- DoT (Burn, Bleed, Poison) not fully implemented
- No AoE skill handling (yet)
- No animation system
- No sound effects
- Stun/Sleep not fully implemented
- No crystal stealing/manipulation

### Planned Features
- Full status effect system
- AoE and multi-target skills
- Passive abilities
- Evolution mid-battle effects
- Animations and VFX
- Sound effects
- PvP matchmaking
- Replay system
- Battle statistics

---

## Performance Notes

- Battles typically take 5-15 rounds
- Each turn has 800ms delay (customizable)
- Auto-scrolling battle log
- Real-time HP bar updates
- Smooth transitions and animations ready for CSS

---

## Troubleshooting

### Battle doesn't start
- Check browser console for errors
- Ensure files are served via HTTP (not file://)
- Verify battle.js is loaded before HTML script

### UI not updating
- Check that callbacks are properly passed
- Verify `onUpdate` and `onLog` functions exist
- Check browser console for errors

### Damage seems wrong
- Review type effectiveness chart
- Check if buffs/debuffs are active
- Verify FOKUS crit calculation
- Remember: 15% random variance applies

---

## Example Integration in Main Game

```javascript
// In your main game file:
import { BattleManager, EggoFactory } from './src/js/battle.js';

class Game {
    startBattle(playerTeam, enemyTeam) {
        const battle = new BattleManager(
            playerTeam,
            enemyTeam,
            this.onBattleLog.bind(this),
            this.onBattleUpdate.bind(this)
        );

        battle.startBattle().then(() => {
            if (battle.winner === 'PLAYER') {
                this.handleVictory(battle);
            } else {
                this.handleDefeat(battle);
            }
        });
    }

    onBattleLog(message, type) {
        this.ui.addLogEntry(message, type);
    }

    onBattleUpdate(state) {
        this.ui.updateBattleState(state);
    }

    handleVictory(battle) {
        // Award XP, shells, etc.
        this.player.gainXP(100);
        this.player.gainShells(500);
    }
}
```

---

## Credits

**Version:** 1.0
**Date:** 2025-11-18
**Status:** Battle System Core Complete

Implements COMBAT_SYSTEM.md v1.0 specification
