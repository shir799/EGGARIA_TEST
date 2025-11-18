# EGGARIA Battle System - Quick Reference Card

## 30-Second Setup

```javascript
// 1. Include battle.js
<script src="src/js/battle.js"></script>

// 2. Create teams
const playerTeam = [
    EggoFactory.createPobbly(),
    EggoFactory.createGlimmu(),
    EggoFactory.createLumifell()
];

const enemyTeam = [
    EggoFactory.createRandal(),
    EggoFactory.createRandal(),
    EggoFactory.createRandal()
];

// 3. Start battle
const battle = new BattleManager(
    playerTeam,
    enemyTeam,
    (msg, type) => console.log(msg),  // Log callback
    (state) => updateUI(state)         // Update callback
);

await battle.startBattle();

// 4. Check winner
if (battle.winner === 'PLAYER') {
    // Victory!
}
```

---

## Built-in Eggos

```javascript
EggoFactory.createPobbly()    // SCHLEIM, Balanced, DEF debuff
EggoFactory.createGlimmu()    // ELEKTRO, Fast, SPD slow
EggoFactory.createLumifell()  // NATUR, Healer, 25% HP heal
EggoFactory.createRandal()    // GESTEIN, Tank, DEF buff
```

---

## Create Custom Eggo

```javascript
const myEggo = new Eggo(
    'Name',
    'TYPE',  // or ['TYPE1', 'TYPE2'] for dual
    { HP: 300, ATK: 20, DEF: 20, SPD: 15, FOKUS: 15 },
    [skill1, skill2]
);
```

---

## Create Custom Skill

```javascript
const skill = new Skill(
    'Skill Name',
    3,              // Crystal cost
    70,             // Power (0 for non-damage)
    'FEUER',        // Type
    'SINGLE_ENEMY', // Target
    (attacker, target, battle) => {
        // Effect callback (optional)
        if (Math.random() < 0.3) {
            target.addDebuff('DEF', 0.2, 2);
            battle.log(`${target.name}'s DEF fell!`, 'status');
        }
    }
);
```

---

## Types

```
NEUTRAL, NATUR, FEUER, WASSER, ELEKTRO,
GESTEIN, DUNKEL, HIMMEL, SCHLEIM, ZEIT, MUTATION
```

**Super Effective (1.5x):**
- FEUER → NATUR, SCHLEIM
- WASSER → FEUER, GESTEIN
- NATUR → WASSER, GESTEIN
- ELEKTRO → WASSER, HIMMEL
- GESTEIN → FEUER, ELEKTRO
- DUNKEL → HIMMEL, ZEIT
- HIMMEL → DUNKEL, NATUR

---

## Target Types

```
'SINGLE_ENEMY'  - One enemy (auto-targeted)
'ALL_ENEMIES'   - All enemies (AoE)
'SINGLE_ALLY'   - One ally (auto-targeted)
'ALL_ALLIES'    - All allies (team buff)
'SELF'          - Only the caster
```

---

## Buffs & Debuffs

```javascript
// Buff (increase stat)
eggo.addBuff('ATK', 0.25, 2);  // +25% ATK for 2 rounds

// Debuff (decrease stat)
eggo.addDebuff('DEF', 0.20, 2);  // -20% DEF for 2 rounds

// Valid stats: 'ATK', 'DEF', 'SPD', 'FOKUS'
```

---

## Damage Formula

```
RAW = (ATK / DEF) * POWER * TYPE_MULTIPLIER
ACTUAL = RAW * random(0.85, 1.15)
if CRIT: ACTUAL *= 1.5
```

**Crit Chance:**
```
BASE = 5%
BONUS = FOKUS / 200
TOTAL = BASE + BONUS

Examples:
FOKUS 20 → 15% crit
FOKUS 40 → 25% crit
```

---

## Battle Settings

```javascript
battleManager.playerCrystals = 4;    // Starting
battleManager.crystalRefill = 4;     // Per round
battleManager.maxCrystals = 12;      // Cap
```

---

## UI Callbacks

```javascript
// Log callback - battle events
function onLog(message, type) {
    // Types: 'normal', 'skill', 'damage', 'crit',
    //        'heal', 'status', 'death', 'victory',
    //        'defeat', 'info', 'round'
}

// Update callback - state changes
function onUpdate(state) {
    // state.playerTeam
    // state.enemyTeam
    // state.playerCrystals
    // state.enemyCrystals
    // state.round
}
```

---

## Common Patterns

### Damage + Debuff
```javascript
new Skill('Power Break', 3, 60, 'NEUTRAL', 'SINGLE_ENEMY',
    (attacker, target, battle) => {
        target.addDebuff('ATK', 0.3, 2);
        battle.log(`${target.name}'s ATK fell!`, 'status');
    }
);
```

### Self Buff
```javascript
new Skill('Harden', 2, 0, 'NEUTRAL', 'SELF',
    (attacker, target, battle) => {
        attacker.addBuff('DEF', 0.4, 3);
        battle.log(`${attacker.name}'s DEF rose!`, 'status');
    }
);
```

### Heal (Special handling in BattleManager)
```javascript
new Skill('Heal', 3, 0, 'NATUR', 'SINGLE_ALLY');
// Heals 25% maxHP automatically
```

### High Power, High Cost
```javascript
new Skill('Ultimate', 6, 95, 'MUTATION', 'SINGLE_ENEMY',
    (attacker, target, battle) => {
        // Guaranteed crit or other special effect
    }
);
```

---

## Eggo Methods

```javascript
eggo.getEffectiveATK()    // ATK with buffs/debuffs
eggo.getEffectiveDEF()    // DEF with buffs/debuffs
eggo.getEffectiveSPD()    // SPD with buffs/debuffs
eggo.getCritChance()      // Calculated crit %
eggo.takeDamage(amount)   // Apply damage
eggo.heal(amount)         // Restore HP
eggo.isAlive              // Boolean
eggo.currentHP            // Current HP
eggo.maxHP                // Max HP
```

---

## Battle Flow

```
1. Init: 4 crystals each team
2. Each Round:
   - Refill +4 crystals (max 12)
   - Sort by SPEED (highest first)
   - Execute turns
   - Tick buff/debuff durations
   - Check winner
3. End: Show result
```

---

## Files

```
game/
├── battle.html            # 1v1 test
├── battle-3v3.html        # 3v3 test
├── BATTLE_SYSTEM_GUIDE.md # Full docs
├── QUICK_REFERENCE.md     # This file
└── src/
    ├── js/battle.js       # Engine
    └── css/battle.css     # UI styles
```

---

## Test It

```bash
cd game
python3 -m http.server 8000
# Open http://localhost:8000/battle-3v3.html
```

---

## Extend It

**Add new Eggo:**
```javascript
EggoFactory.createMyEggo = function() {
    return new Eggo('MyEggo', 'FEUER',
        { HP: 280, ATK: 25, DEF: 18, SPD: 20, FOKUS: 17 },
        [customSkill]
    );
};
```

**Add AoE skill:**
```javascript
// (Requires modifying BattleManager.executeTurn)
const aoe = new Skill('Earthquake', 5, 50, 'GESTEIN', 'ALL_ENEMIES');
```

**Add DoT (Burn/Poison):**
```javascript
// (Requires modifying BattleManager.executeRound)
eggo.addDebuff('BURN', 0.04, 2);  // 4% per round
```

---

## Performance Tips

- Battles: 5-15 rounds typical
- Turn delay: 800ms (customizable)
- Use `battle.stopBattle()` to abort
- Log auto-scrolls
- UI updates are async-safe

---

## Troubleshooting

**Battle won't start:**
- Serve via HTTP (not file://)
- Check console for errors
- Verify battle.js loaded

**Damage seems off:**
- Type effectiveness applies
- 15% random variance
- Buffs/debuffs stack multiplicatively

**UI not updating:**
- Check callbacks are passed
- Verify functions exist
- Check console errors

---

## Next Steps

1. ✅ Core battle system works
2. Add animations (CSS/canvas)
3. Implement full status effects (DoT, stun, etc.)
4. Add sound effects
5. Create PvP system
6. Add battle replay

---

**Version:** 1.0
**Status:** Ready for integration
**Documentation:** See BATTLE_SYSTEM_GUIDE.md
