# EGGARIA - Komplettes Kampfsystem

## 🎯 Kampf-Mechanik - Exakte Spezifikation

### Grund-Regeln

1. **Team-Struktur**
   - Jedes Team: **3 Eggos**
   - Alle 3 Eggos sind gleichzeitig aktiv
   - Kein Benching/Switching während des Kampfes

2. **Kristall-System**
   - **Start-Kristalle**: 4 pro Team
   - **Pro Runde**: +4 Kristalle
   - **Maximum**: 10 Kristalle
   - **Kosten**: Abilities verbrauchen 1-7 Kristalle
   - **Basic Attack**: Immer kostenlos (0 Kristalle)

3. **Turn Order**
   - Sortierung nach **SPD-Stat** (höchster zuerst)
   - Bei gleicher SPD: Zufall
   - Jedes lebende Eggo handelt einmal pro Runde

---

## 📊 Damage-Formel - Exakt

### Base Damage
```javascript
baseDamage = abilityPower * (attackerATK / 50)
```

### Defense Reduction
```javascript
defenseReduction = defenderDEF / (defenderDEF + 100)
// Beispiele:
// DEF 0:   0% Reduction
// DEF 25:  20% Reduction
// DEF 50:  33% Reduction
// DEF 100: 50% Reduction
// DEF 200: 67% Reduction
```

### Random Variance
```javascript
randomFactor = 0.9 + Math.random() * 0.2  // 0.9 bis 1.1
```

### Final Damage
```javascript
finalDamage = Math.round(
    baseDamage * (1 - defenseReduction) * randomFactor
)
finalDamage = Math.max(1, finalDamage)  // Minimum 1 Schaden
```

### Beispiel-Rechnung

**Angreifer**: Gliffer (Lv15)
- ATK: 92
- Ability "Blitzbruch": Power 85

**Verteidiger**: Aegiron (Lv15)
- DEF: 51

```
baseDamage = 85 * (92 / 50) = 85 * 1.84 = 156.4

defReduction = 51 / (51 + 100) = 51 / 151 = 0.338 (33.8%)

randomFactor = 1.05 (Beispiel)

finalDamage = round(156.4 * (1 - 0.338) * 1.05)
            = round(156.4 * 0.662 * 1.05)
            = round(108.7)
            = 109 Schaden
```

---

## ⚔️ Runden-Ablauf - Schritt für Schritt

### 1. Runden-Start
```
1. Kristalle auffüllen
   playerCrystals = min(playerCrystals + 4, 10)
   enemyCrystals = min(enemyCrystals + 4, 10)

2. Battle Log Update
   "--- Runde X ---"

3. Turn Order bestimmen
   Alle lebenden Eggos nach SPD sortieren
```

### 2. Turn Execution
```
Für jedes Eggo in Turn Order:
    1. Prüfe: HP > 0?
    2. Wähle Aktion:
       - Player: Manuell oder Auto
       - Enemy AI: 60% Ability (wenn genug Kristalle), sonst Basic

    3. Ziel wählen:
       - Single: Zufälliger lebender Gegner
       - All: Alle lebenden Gegner
       - Ally/Team: Verbündete

    4. Kristalle abziehen
    5. Damage berechnen
    6. HP aktualisieren
    7. Battle Log Update
```

### 3. Ende-Runde-Effekte
```
1. DoT-Schaden (Burn, Bleed, Poison)
2. HoT-Heilung (Regen)
3. Buff/Debuff Timer -1
4. Abgelaufene Buffs entfernen
```

### 4. Win-Condition Check
```
playerAlive = team.some(e => e.currentHP > 0)
enemyAlive = enemyTeam.some(e => e.currentHP > 0)

if (!enemyAlive): Victory
if (!playerAlive): Defeat
else: Nächste Runde
```

---

## 🤖 AI-Logik - Gegner-Verhalten

### Aktions-Wahl
```javascript
function chooseEnemyAction(enemy) {
    const canUseAbility = crystals >= enemy.ability.cost;
    const useAbilityChance = 0.6;  // 60%

    if (canUseAbility && Math.random() < useAbilityChance) {
        return {
            type: 'ability',
            ability: enemy.ability,
            cost: enemy.ability.cost
        };
    } else {
        return {
            type: 'basic',
            power: 40,
            cost: 0
        };
    }
}
```

### Ziel-Wahl (Aktuell: Simple)
```javascript
function chooseTarget(targetType) {
    const aliveEnemies = playerTeam.filter(e => e.currentHP > 0);

    if (targetType === 'single') {
        return aliveEnemies[Math.floor(Math.random() * aliveEnemies.length)];
    }

    if (targetType === 'all') {
        return aliveEnemies;  // Array
    }

    // ... weitere Target-Typen
}
```

### Erweiterte AI (Planned)
```javascript
// Prioritäten-System
function intelligentTargeting(enemies) {
    // 1. Schwache Ziele (< 30% HP) priorisieren
    const weakTargets = enemies.filter(e => e.currentHP / e.maxHP < 0.3);
    if (weakTargets.length > 0) return weakTargets[0];

    // 2. Healer/Support angreifen
    const supports = enemies.filter(e => e.role === 'support');
    if (supports.length > 0) return supports[0];

    // 3. Höchster ATK-Gegner
    return enemies.sort((a,b) => b.atk - a.atk)[0];
}
```

---

## 💥 Status-Effekte - Vollständige Liste

### Damage over Time (DoT)

#### Burn (Verbrennung)
```javascript
duration: 2-3 Runden
damage: 4% maxHP pro Runde
effect: ATK -10%
applied: FEUER-Abilities
```

#### Bleed (Blutung)
```javascript
duration: 2 Runden
damage: 5% maxHP pro Runde
effect: -
applied: Physische Abilities
```

#### Poison (Gift)
```javascript
duration: 3 Runden
damage: 3% maxHP pro Runde
effect: Heilung -50%
applied: NATUR-Abilities (geplant)
```

### Crowd Control (CC)

#### Stun (Betäubung)
```javascript
duration: 1 Runde
effect: Aktion wird komplett übersprungen
canStack: Nein
```

#### Sleep (Schlaf)
```javascript
duration: 1-2 Runden
effect: Aktion übersprungen
breaksOn: Jeder Schaden
canStack: Nein
```

#### Confuse (Verwirrung)
```javascript
duration: 2 Runden
effect: 50% Chance, Aktion verfehlt Ziel
canStack: Nein
```

#### Paralyse/Slow
```javascript
duration: 1-2 Runden
effect: SPD -30%
canStack: Ja (bis -50% max)
```

### Stat-Modifiers

#### DEF Down
```javascript
duration: 2 Runden
effect: DEF -20% bis -50%
source: "Schalenstoß", "Eisenbrecher"
```

#### ATK Up
```javascript
duration: 2 Runden
effect: ATK +10% bis +50%
source: "Zuckerschub", "Sternenbalsam"
```

#### SPD Up/Down
```javascript
duration: 1-2 Runden
effect: SPD ±20% bis ±50%
source: "Zeitwächter", "Zeitschrei"
```

### Protective

#### Shield (Schild)
```javascript
duration: 1-2 Runden
effect: Absorbiert X HP Schaden
calculation: % von maxHP
breaks: Wenn Schaden >= Shield HP
```

#### Reflect (Rückschlag)
```javascript
duration: 2 Runden
effect: X% erlittener Schaden geht zurück an Angreifer
calculation: Nach Damage-Reduction
```

#### Damage Reduction
```javascript
duration: 1-2 Runden
effect: Eingehender Schaden -X%
calculation: Vor Defense-Stat
```

---

## 🎲 Kritische Treffer (Crit)

### Base Crit System
```javascript
baseCritChance = FOK / 1000  // FOK 50 = 5% Crit

critDamage = normalDamage * 1.5  // +50% Schaden

// Mit Spörm Buff:
buffedCritChance = baseCritChance + 0.20  // +20%
```

### Crit-Modifiers
```javascript
// Rasierditsch - garantiert wenn < 50% HP
if (target.currentHP / target.maxHP < 0.5) {
    critChance = 1.0;  // 100%
}

// Nachtwind - hohe Crit-Chance
baseCritChance *= 1.5;
```

---

## 🔄 Special Ability-Mechaniken

### Multi-Target (AoE)

#### All Enemies
```javascript
targets = enemyTeam.filter(e => e.currentHP > 0);
targets.forEach(target => {
    damage = calculateDamage(attacker, target, power);
    target.currentHP -= damage;

    // Proc-Chance einzeln pro Ziel
    if (Math.random() < procChance) {
        applyEffect(target, effect);
    }
});
```

#### Chain/Bounce
```javascript
// Funkenkette: 3 Ziele, -20% pro Sprung
let currentPower = basePower;
let targets = [];
let alreadyHit = [];

for (let i = 0; i < 3; i++) {
    const available = enemies.filter(e =>
        e.currentHP > 0 && !alreadyHit.includes(e)
    );

    if (available.length === 0) break;

    const target = available[Math.floor(Math.random() * available.length)];
    dealDamage(attacker, target, currentPower);

    alreadyHit.push(target);
    currentPower *= 0.8;  // -20%
}
```

### Conditional Damage

#### Situational Bonus
```javascript
// Gliffer - +30% wenn Ziel verlangsamt
let damage = baseDamage;
if (target.hasStatus('slow') || target.hasStatus('paralyze')) {
    damage *= 1.3;
}

// Nachtschleich - +30% gegen debuffed
if (target.debuffs.length > 0) {
    damage *= 1.3;
}

// Dota-Chimäre 2 - +50% gegen DoT
if (target.hasDoT()) {
    damage *= 1.5;
}
```

### Healing
```javascript
function heal(caster, target, percentage) {
    const healAmount = Math.round(target.maxHP * percentage);
    target.currentHP = Math.min(
        target.currentHP + healAmount,
        target.maxHP
    );
    return healAmount;
}

// Lumifell - 25% Heal + Debuff entfernen
const healed = heal(caster, target, 0.25);
removeRandomDebuff(target);

// Flora - Team-Heal 20% + Alle Debuffs
team.forEach(ally => {
    heal(caster, ally, 0.20);
    removeAllDebuffs(ally);
});
```

### Crystal Manipulation

#### Steal
```javascript
// Psiphon - Gedankenriss
if (Math.random() < 0.20) {  // 20% Chance
    if (enemyCrystals >= 1) {
        enemyCrystals -= 1;
        playerCrystals = Math.min(playerCrystals + 1, 10);
        log("Kristall gestohlen!");
    }
}
```

#### Bonus on Kill
```javascript
// Aika - Zeitklinge
dealDamage(attacker, target, power);
if (target.currentHP <= 0) {
    playerCrystals = Math.min(playerCrystals + 1, 10);
    log("+1 Bonus-Kristall!");
}
```

### Turn Manipulation

#### Extra Turn
```javascript
// Chronowl - Zeitfeder
function grantExtraTurn(ally) {
    // Ally bekommt sofort eine Extra-Aktion
    turnQueue.unshift(ally);  // An Anfang der Queue
}
```

#### Delay Turn
```javascript
// Chronowurm - Zeitbiss
if (Math.random() < 0.30) {
    // Gegner ans Ende der aktuellen Runde
    moveToEndOfQueue(target);
}
```

#### Lock Abilities
```javascript
// Kodaxos - Zeitversiegelung
function sealAbilities(target, duration) {
    target.canOnlyBasicAttack = true;
    target.sealDuration = duration;
}
// Nächste Runde: nur Basic Attack möglich
```

---

## 📈 Level-Scaling

### Stat-Wachstum pro Level

```javascript
function calculateLevelStats(baseStats, level, growth) {
    return {
        hp:  round(baseStats.hp  * (1 + growth * (level - 1))),
        atk: round(baseStats.atk * (1 + growth * (level - 1))),
        def: round(baseStats.def * (1 + growth * (level - 1))),
        spd: round(baseStats.spd * (1 + growth * (level - 1))),
        fok: round(baseStats.fok * (1 + growth * (level - 1)))
    };
}
```

### Beispiel: Pobbly (COM, Growth 0.04)

| Level | HP  | ATK | DEF | SPD | FOK |
|-------|-----|-----|-----|-----|-----|
| 1     | 300 | 20  | 20  | 15  | 15  |
| 5     | 348 | 23  | 23  | 17  | 17  |
| 10    | 408 | 27  | 27  | 20  | 20  |
| 15    | 468 | 31  | 31  | 23  | 23  |

### Elite-Levels (+1 bis +10)

```javascript
function applyEliteBonus(stats, eliteLevel) {
    const bonus = eliteLevel * 0.02;  // 2% pro Elite-Stufe

    return {
        hp:  round(stats.hp  * (1 + bonus)),
        atk: round(stats.atk * (1 + bonus)),
        def: round(stats.def * (1 + bonus)),
        spd: round(stats.spd * (1 + bonus)),
        fok: round(stats.fok * (1 + bonus))
    };
}
```

### Beispiel: Lv15 Gliffer Elite +5

```
Base Lv15: HP 764 / ATK 92 / DEF 46
Elite +5:  2% * 5 = 10% Bonus

HP:  764 * 1.10 = 840
ATK: 92  * 1.10 = 101
DEF: 46  * 1.10 = 51
```

---

## 🏆 Kampf-Belohnungen

### Sieg-Belohnung
```javascript
function calculateReward(regionLevel) {
    const baseShells = 100 * regionLevel;
    const baseECcoins = 10;

    // Mit Loot-Eggo im Team
    if (team.some(e => e.name === "Aurumander")) {
        baseShells *= 1.20;  // +20%
    }
    if (team.some(e => e.name === "Gremgold")) {
        baseShells *= 1.15;  // +15%
    }

    return {
        shells: round(baseShells),
        eccoins: baseECcoins
    };
}
```

### XP-System (geplant)
```javascript
function gainXP(eggo, enemyLevel) {
    const baseXP = 50 * enemyLevel;
    const levelDiff = enemyLevel - eggo.level;
    const bonus = Math.max(0.5, 1 + (levelDiff * 0.1));

    const totalXP = round(baseXP * bonus);
    eggo.xp += totalXP;

    checkLevelUp(eggo);
}
```

---

## 🎯 Type-Advantages (Geplant)

### Type-Chart Konzept

```javascript
const TYPE_CHART = {
    FEUER: {
        strong: ['NATUR', 'SCHLEIM'],  // 1.5x Damage
        weak: ['WASSER', 'GESTEIN'],   // 0.67x Damage
        immune: []
    },
    WASSER: {
        strong: ['FEUER', 'GESTEIN'],
        weak: ['ELEKTRO', 'NATUR'],
        immune: []
    },
    ELEKTRO: {
        strong: ['WASSER', 'HIMMEL'],
        weak: ['GESTEIN'],
        immune: []
    },
    NATUR: {
        strong: ['WASSER', 'GESTEIN'],
        weak: ['FEUER', 'DUNKEL'],
        immune: []
    },
    GESTEIN: {
        strong: ['ELEKTRO', 'FEUER'],
        weak: ['NATUR', 'WASSER'],
        immune: []
    },
    DUNKEL: {
        strong: ['ZEIT', 'NATUR'],
        weak: ['HIMMEL'],
        immune: []
    },
    HIMMEL: {
        strong: ['DUNKEL', 'NATUR'],
        weak: ['MUTATION'],
        immune: []
    },
    ZEIT: {
        strong: ['NEUTRAL'],
        weak: ['DUNKEL'],
        immune: []
    },
    MUTATION: {
        strong: ['*'],  // Gegen alles neutral
        weak: [],
        immune: []
    }
};

function getTypeMultiplier(attackType, defenderTypes) {
    let multiplier = 1.0;

    defenderTypes.forEach(defType => {
        const matchup = TYPE_CHART[attackType];
        if (matchup.strong.includes(defType)) multiplier *= 1.5;
        if (matchup.weak.includes(defType)) multiplier *= 0.67;
        if (matchup.immune.includes(defType)) multiplier = 0;
    });

    return multiplier;
}
```

---

## 🔬 Balance-Überlegungen

### Power-Budget nach Rarity

| Rarity | Ability Cost | Power Range | Special Effects |
|--------|--------------|-------------|-----------------|
| COM    | 2-3          | 60-70       | Basic           |
| UNC    | 3-4          | 65-75       | 1 Effect        |
| RAR    | 4-5          | 70-80       | 2 Effects       |
| EPIC   | 4-5          | 75-85       | Strong Effects  |
| LEG    | 5-6          | 85-95       | Game-Changing   |
| MYTH   | 5-7          | 85-100      | Ultimate        |

### Kosten vs. Power Balance

```
Efficiency = Power / Cost

Optimal Range: 15-25
- Basic Attack: 40 / 0 = ∞ (fallback)
- Good Ability: 75 / 4 = 18.75
- Strong Ability: 90 / 5 = 18.0
- Ultimate: 100 / 7 = 14.3 (Effekt rechtfertigt niedrigere Efficiency)
```

---

## 🎮 Player-Strategie Tipps

### Team-Komposition

**Balanced Team**
```
1 Tank (Aegiron, Kristallspitz)
1 DPS (Gliffer, Rasierditsch)
1 Support (Flora, Lumastar)
```

**Aggro-Team**
```
3 Attackers (Dota-Chimäre, Stahlflügel, Nachtwind)
Ziel: Schneller Burst, bevor Gegner reagiert
```

**Stall-Team**
```
2 Tanks (Shuwatte, Aegiron)
1 Healer (Flora)
Ziel: Lange Kämpfe, Gegner ausbluten
```

### Kristall-Management

```
Early Game (Runde 1-2):
- Spare Kristalle (nutze Basic Attacks)
- Warte auf 8-10 Kristalle

Mid Game (Runde 3-4):
- Nutze starke Abilities
- Kombiniere Buffs + Damage

Late Game (Runde 5+):
- Spam Ultimates
- Kristalle sind reichlich vorhanden
```

### Prioritäten

1. **Eliminiere Healer zuerst** (Flora, Lumastar)
2. **CC-Units fokussieren** (Hypnofalter, Kodaxos)
3. **Schwache Ziele finishen** (<30% HP)
4. **Tanks ignorieren** (wenn möglich)

---

## 📝 Beispiel-Kampf - Vollständig

### Setup
**Player Team**:
- Pobbly Lv5
- Glimmu Lv5
- Lumifell Lv5

**Enemy Team**:
- Krustein Lv3
- Nachtschleich Lv3
- Funki Lv3

**Start**: Beide 4 Kristalle

---

### Runde 1

**Kristalle**: Player 4→8, Enemy 4→8

**Turn Order** (nach SPD):
1. Glimmu (SPD 29)
2. Nachtschleich (SPD 27)
3. Funki (SPD 15)
4. Lumifell (SPD 17)
5. Pobbly (SPD 17)
6. Krustein (SPD 10)

**Aktionen**:

1. **Glimmu**: Funkenzwick auf Nachtschleich
   - Cost: 3, Crystals: 8→5
   - Damage: 60 * (23/50) * (1 - 16/(16+100)) * 1.0 = 24
   - Proc: 25% Paralyse → Miss
   - Nachtschleich: 260 → 236 HP

2. **Nachtschleich**: Schattenhieb auf Glimmu
   - Cost: 3, Crystals: 8→5
   - Damage: 70 * (22/50) * (1 - 17/(17+100)) * 1.0 = 26
   - Glimmu: 290 → 264 HP

3. **Funki**: Basic Attack auf Pobbly
   - Cost: 0, Crystals: 5→5
   - Damage: 40 * (30/50) * (1 - 23/(23+100)) * 1.0 = 19
   - Pobbly: 348 → 329 HP

4. **Lumifell**: Sanftes Leuchten auf Glimmu
   - Cost: 3, Crystals: 5→2
   - Heal: 290 * 0.25 = 73
   - Glimmu: 264 → 337 HP (capped at 290)

5. **Pobbly**: Schalenstoß auf Krustein
   - Cost: 3, Crystals: 2→0 (nicht genug!)
   - → Basic Attack stattdessen
   - Damage: 40 * (23/50) * (1 - 26/(26+100)) * 1.0 = 14
   - Krustein: 390 → 376 HP

6. **Krustein**: Harte Schale
   - Cost: 3, Crystals: 5→2
   - Shield: 390 * 0.20 = 78 HP für 2 Runden

**Ende Runde 1**:
- Player: 5 Crystals, alle alive
- Enemy: 2 Crystals, alle alive

---

### Runde 2

**Kristalle**: Player 5→9, Enemy 2→6

... Kampf geht weiter ...

---

## 🔧 Debug & Testing Commands

### Console-Commands (für Entwicklung)

```javascript
// Alle Eggos entsperren
EGGOS_DATA.forEach(template => {
    gameState.ownedEggos.push(createEggo(template.id, 15));
});

// Ressourcen hinzufügen
gameState.shells += 10000;
gameState.eccoins += 1000;

// Kampf-Test
startBattle();

// Alle Fragmente freischalten
gameState.fragments = 10;

// Level-Up ganzes Team
gameState.team.forEach(e => {
    e.level = 15;
    calculateStats(e, EGGOS_DATA.find(t => t.id === e.templateId));
});
```

---

**Ende des Kampfsystem-Dokuments**

Diese Spezifikation dient als vollständige Referenz für das Battle-System von EGGARIA.
Alle Formeln, Mechaniken und Balancing-Werte sind hier dokumentiert.
