# EGGARIA - ALL 46 EGGOS (COMPLETE DATABASE)

## STAT FORMULAS & LEVEL SYSTEM

### Level Progression (1-15)

```python
# For each stat:
Stat(Level) = round(Stat(1) * (1 + growth * (Level - 1)))

# Growth rates by rarity:
COMMON (COM):    growth = 0.04  (4% per level)
UNCOMMON (UNC):  growth = 0.045 (4.5% per level)
RARE (RAR):      growth = 0.05  (5% per level)
EPIC (EPIC):     growth = 0.055 (5.5% per level)
LEGENDARY (LEG): growth = 0.06  (6% per level)
MYTH (MYTH):     growth = 0.065 (6.5% per level)
```

### Elite Levels (+1 to +10)

```python
# After reaching Level 15, you can enhance with Elite levels
Elite_Bonus = 0.02 * Elite_Level  # 2% per elite level

Stat_Elite(Level, Elite) = round(Stat(Level) * (1 + Elite_Bonus))

# Example:
# Level 15, ATK = 31
# Elite +5 → Bonus = 0.10 (10%)
# ATK_Elite = round(31 * 1.10) = 34
```

### Stat Budget System

```python
# Each rarity has a "budget" that distributes across stats:
# Formula: HP/10 + ATK + DEF + SPD + FOKUS = Budget

COMMON:    Budget = 100
UNCOMMON:  Budget = 110
RARE:      Budget = 120
EPIC:      Budget = 135
LEGENDARY: Budget = 150
MYTH:      Budget = 160
```

---

## ALL 46 EGGOS - COMPLETE LIST

### Format:
```
NAME (Rarity, Role)
Type(s): X + Y
Evolution: from → to

Stats L1:  HP / ATK / DEF / SPD / FOKUS
Stats L15: HP / ATK / DEF / SPD / FOKUS

Basic Attack:
- Cost: 0, Power: 40, Type: Primary type, Target: Single Enemy

Skill - "NAME"
- Cost: X, Power: Y, Type: Z, Target: W
- Effect: [description]
```

---

## 1. POBBLY (COM, Balanced)

**Type**: SCHLEIM
**Role**: Allrounder / Early Game
**Evolution**: → Pobshow (MYTH, requires Spörm + Mutation chance)

**Stats L1**: 300 / 20 / 20 / 15 / 15
**Stats L15**: 468 / 31 / 31 / 23 / 23

**Basic Attack**:
- Cost: 0, Power: 40, Type: SCHLEIM, Target: Single Enemy

**Skill - "Schalenstoß"**:
- Cost: 3, Power: 65, Type: SCHLEIM, Target: Single Enemy
- Effect: 20% chance to reduce target's DEF by 20% for 2 rounds

---

## 2. POBSHOW (MYTH, Attacker)

**Type**: SCHLEIM + MUTATION
**Role**: Mythic DPS / Mutation Boss
**Evolution**: Mythic form of Pobbly (Pobbly + Spörm)

**Stats L1**: 400 / 48 / 24 / 24 / 24
**Stats L15**: 764 / 92 / 46 / 46 / 46

**Basic Attack**:
- Cost: 0, Power: 40, Type: SCHLEIM, Target: Single Enemy

**Skill - "Mutationswoge"**:
- Cost: 5, Power: 85, Type: MUTATION, Target: Single Enemy
- Effect: 30% chance to apply random debuff (DEF↓, SPD↓, or FOKUS↓)

---

## 3. GLIMMU (COM, Speedster)

**Type**: ELEKTRO
**Role**: Fast Electric Attacker
**Evolution**: → Gliffer (MYTH, requires Spörm + Mutation)

**Stats L1**: 250 / 20 / 15 / 25 / 15
**Stats L15**: 390 / 31 / 23 / 39 / 23

**Basic Attack**:
- Cost: 0, Power: 40, Type: ELEKTRO, Target: Single Enemy

**Skill - "Funkenzwick"**:
- Cost: 3, Power: 60, Type: ELEKTRO, Target: Single Enemy
- Effect: 25% chance to Paralyze/Slow (SPD -30% for 1 round)

---

## 4. GLIFFER (MYTH, Attacker)

**Type**: ELEKTRO + MUTATION
**Role**: High-Crit Electric DPS
**Evolution**: Mythic form of Glimmu

**Stats L1**: 400 / 48 / 24 / 24 / 24
**Stats L15**: 764 / 92 / 46 / 46 / 46

**Basic Attack**:
- Cost: 0, Power: 40, Type: ELEKTRO, Target: Single Enemy

**Skill - "Blitzbruch"**:
- Cost: 5, Power: 85, Type: ELEKTRO, Target: Single Enemy
- Effect: If target is already slowed/paralyzed → +30% damage

---

## 5. RASIER (COM, Attacker)

**Type**: GESTEIN
**Role**: Physical Attacker with Bleed
**Evolution**: → Rasierditsch (MYTH, requires Spörm)

**Stats L1**: 250 / 30 / 15 / 15 / 15
**Stats L15**: 390 / 47 / 23 / 23 / 23

**Basic Attack**:
- Cost: 0, Power: 40, Type: GESTEIN, Target: Single Enemy

**Skill - "Klingenschnitt"**:
- Cost: 3, Power: 70, Type: GESTEIN, Target: Single Enemy
- Effect: 20% chance to apply Bleed (5% maxHP for 2 rounds)

---

## 6. RASIERDITSCH (MYTH, Attacker)

**Type**: GESTEIN + MUTATION
**Role**: Bleed Specialist / Execute
**Evolution**: Mythic form of Rasier

**Stats L1**: 400 / 48 / 24 / 24 / 24
**Stats L15**: 764 / 92 / 46 / 46 / 46

**Basic Attack**:
- Cost: 0, Power: 40, Type: GESTEIN, Target: Single Enemy

**Skill - "Albtraum-Rasur"**:
- Cost: 5, Power: 90, Type: GESTEIN, Target: Single Enemy
- Effect: If target is below 50% HP → guaranteed Critical Hit

---

## 7. LUMIFELL (COM, Support)

**Type**: NATUR
**Role**: Healer / Debuff Cleanse
**Evolution**: → Lumastar (EPIC, requires Sternenstaub item)

**Stats L1**: 300 / 15 / 20 / 15 / 20
**Stats L15**: 468 / 23 / 31 / 23 / 31

**Basic Attack**:
- Cost: 0, Power: 40, Type: NATUR, Target: Single Enemy

**Skill - "Sanftes Leuchten"**:
- Cost: 3, Power: 0 (Heal), Type: NATUR, Target: Single Ally
- Effect: Heals 25% maxHP and removes 1 debuff

---

## 8. LUMASTAR (EPIC, Support)

**Type**: NATUR + HIMMEL
**Role**: Team Healer + Buffer
**Evolution**: Evolved from Lumifell (via Sternenstaub)

**Stats L1**: 400 / 20 / 27 / 20 / 28
**Stats L15**: 708 / 35 / 48 / 35 / 50

**Basic Attack**:
- Cost: 0, Power: 40, Type: HIMMEL, Target: Single Enemy

**Skill - "Sternenbalsam"**:
- Cost: 4, Power: 0 (Heal), Type: HIMMEL, Target: All Allies
- Effect: Heals all allies 15% maxHP and grants ATK +10% for 1 round

---

## 9. RANDAL (COM, Tank)

**Type**: NEUTRAL
**Role**: Aggro Tank
**Evolution**: None currently

**Stats L1**: 400 / 15 / 25 / 10 / 10
**Stats L15**: 624 / 23 / 39 / 16 / 16

**Basic Attack**:
- Cost: 0, Power: 40, Type: NEUTRAL, Target: Single Enemy

**Skill - "Standhaft"**:
- Cost: 3, Power: 0, Type: NEUTRAL, Target: Self
- Effect: DEF +40% for 2 rounds, draws more aggro (AI priority)

---

## 10. PYKITTY (COM, Speedster)

**Type**: FEUER
**Role**: Fast Fire Attacker
**Evolution**: → CandyCat (COM, event/cosmetic evolution)

**Stats L1**: 250 / 20 / 15 / 25 / 15
**Stats L15**: 390 / 31 / 23 / 39 / 23

**Basic Attack**:
- Cost: 0, Power: 40, Type: FEUER, Target: Single Enemy

**Skill - "Flammenpirscher"**:
- Cost: 3, Power: 65, Type: FEUER, Target: Single Enemy
- Effect: 30% chance to Burn (4% maxHP + -10% ATK for 2 rounds)

---

## 11. KRUSTEIN (COM, Tank)

**Type**: GESTEIN
**Role**: Early-Game Tank
**Evolution**: → Aegiron (RAR)

**Stats L1**: 400 / 15 / 25 / 10 / 10
**Stats L15**: 624 / 23 / 39 / 16 / 16

**Basic Attack**:
- Cost: 0, Power: 40, Type: GESTEIN, Target: Single Enemy

**Skill - "Harte Schale"**:
- Cost: 3, Power: 0, Type: GESTEIN, Target: Self
- Effect: Shield = 20% maxHP for 2 rounds

---

## 12. MORFROSCH (UNC, Balanced)

**Type**: WASSER + NATUR
**Role**: Hybrid Utility
**Evolution**: None currently

**Stats L1**: 330 / 22 / 22 / 16 / 17
**Stats L15**: 538 / 36 / 36 / 26 / 28

**Basic Attack**:
- Cost: 0, Power: 40, Type: WASSER, Target: Single Enemy

**Skill - "Moorwelle"**:
- Cost: 3, Power: 65, Type: WASSER, Target: Single Enemy
- Effect: 20% chance to Slow (SPD -30% for 1 round)

---

## 13. CANDYCAT (COM, Support)

**Type**: NEUTRAL
**Role**: Fun/Event Support Buffer
**Evolution**: Event form of Pykitty

**Stats L1**: 300 / 15 / 20 / 15 / 20
**Stats L15**: 468 / 23 / 31 / 23 / 31

**Basic Attack**:
- Cost: 0, Power: 40, Type: NEUTRAL, Target: Single Enemy

**Skill - "Zuckerschub"**:
- Cost: 3, Power: 0, Type: NEUTRAL, Target: Single Ally
- Effect: ATK +25% for 2 rounds, then 5% self-damage (crash)

---

## 14. CHRONOWURM (UNC, Caster)

**Type**: ZEIT
**Role**: Time Manipulation / Utility
**Evolution**: → Chronowl (EPIC)

**Stats L1**: 280 / 16 / 16 / 16 / 34
**Stats L15**: 456 / 26 / 26 / 26 / 55

**Basic Attack**:
- Cost: 0, Power: 40, Type: ZEIT, Target: Single Enemy

**Skill - "Zeitbiss"**:
- Cost: 3, Power: 70, Type: ZEIT, Target: Single Enemy
- Effect: 30% chance to delay target's turn to end of next round

---

## 15. AURUMANDER (UNC, Loot/Support)

**Type**: FEUER
**Role**: Gold/Loot Specialist
**Evolution**: → Gremgold (MYTH)

**Stats L1**: 330 / 16 / 22 / 16 / 23
**Stats L15**: 538 / 26 / 36 / 26 / 37

**Basic Attack**:
- Cost: 0, Power: 40, Type: FEUER, Target: Single Enemy

**Skill - "Goldglut"**:
- Cost: 3, Power: 60, Type: FEUER, Target: Single Enemy
- Effect: If enemy is defeated → +20% extra Shells (meta reward effect)

---

## 16. NACHTSCHLEICH (UNC, Speedster)

**Type**: DUNKEL
**Role**: Sneaky Dark Attacker
**Evolution**: → Nachtwind (RAR)

**Stats L1**: 280 / 22 / 16 / 28 / 16
**Stats L15**: 456 / 36 / 26 / 46 / 26

**Basic Attack**:
- Cost: 0, Power: 40, Type: DUNKEL, Target: Single Enemy

**Skill - "Schattenhieb"**:
- Cost: 3, Power: 70, Type: DUNKEL, Target: Single Enemy
- Effect: +30% damage vs targets with debuffs

---

## 17. AEGIRON (RAR, Tank)

**Type**: GESTEIN
**Role**: High-End Tank
**Evolution**: From Krustein

**Stats L1**: 480 / 18 / 30 / 12 / 12
**Stats L15**: 816 / 31 / 51 / 20 / 20

**Basic Attack**:
- Cost: 0, Power: 40, Type: GESTEIN, Target: Single Enemy

**Skill - "Eiserner Wall"**:
- Cost: 4, Power: 0, Type: GESTEIN, Target: Team
- Effect: All allies gain DEF +20% for 2 rounds

---

## 18. TRASSY (RAR, Caster)

**Type**: DUNKEL
**Role**: Control / Trap Setter
**Evolution**: None

**Stats L1**: 300 / 18 / 18 / 18 / 36
**Stats L15**: 510 / 31 / 31 / 31 / 61

**Basic Attack**:
- Cost: 0, Power: 40, Type: DUNKEL, Target: Single Enemy

**Skill - "Trash Talk"**:
- Cost: 4, Power: 65, Type: DUNKEL, Target: Single Enemy
- Effect: 40% chance to Confuse (50% action fails for 2 rounds)

---

## 19. PSIPHON (RAR, Caster)

**Type**: ZEIT
**Role**: Crystal Drain / Control
**Evolution**: None

**Stats L1**: 300 / 18 / 18 / 18 / 36
**Stats L15**: 510 / 31 / 31 / 31 / 61

**Basic Attack**:
- Cost: 0, Power: 40, Type: ZEIT, Target: Single Enemy

**Skill - "Gedankenriss"**:
- Cost: 4, Power: 70, Type: ZEIT, Target: Single Enemy
- Effect: 20% chance to burn 1 crystal from enemy team pool

---

## 20. HYPNOFALTER (RAR, Support)

**Type**: DUNKEL + ZEIT
**Role**: Sleep/CC Support
**Evolution**: None

**Stats L1**: 360 / 18 / 24 / 18 / 24
**Stats L15**: 612 / 31 / 41 / 31 / 41

**Basic Attack**:
- Cost: 0, Power: 40, Type: DUNKEL, Target: Single Enemy

**Skill - "Traumschleier"**:
- Cost: 4, Power: 0, Type: DUNKEL, Target: Single Enemy
- Effect: 30% chance to Sleep target for 1-2 rounds (breaks on damage)

---

## 21. PRISMAD (EPIC, Caster)

**Type**: ZEIT
**Role**: Multi-Tool Caster
**Evolution**: None

**Stats L1**: 340 / 20 / 20 / 20 / 41
**Stats L15**: 602 / 35 / 35 / 35 / 73

**Basic Attack**:
- Cost: 0, Power: 40, Type: ZEIT, Target: Single Enemy

**Skill - "Spektralstrahl"**:
- Cost: 4, Power: 80, Type: ZEIT, Target: Single Enemy
- Effect: Ignores 25% of target's DEF

---

## 22. CHRONOWL (EPIC, Support)

**Type**: ZEIT + HIMMEL
**Role**: Turn Manipulation / Support
**Evolution**: From Chronowurm

**Stats L1**: 400 / 20 / 27 / 20 / 28
**Stats L15**: 708 / 35 / 48 / 35 / 50

**Basic Attack**:
- Cost: 0, Power: 40, Type: ZEIT, Target: Single Enemy

**Skill - "Zeitwächter"**:
- Cost: 4, Power: 0, Type: ZEIT, Target: Team
- Effect: Team SPD +20% for 2 rounds

---

## 23. VORTEXEL (EPIC, Caster)

**Type**: MUTATION + ZEIT
**Role**: Chaos AoE Damage
**Evolution**: Special rare form

**Stats L1**: 340 / 20 / 20 / 20 / 41
**Stats L15**: 602 / 35 / 35 / 35 / 73

**Basic Attack**:
- Cost: 0, Power: 40, Type: MUTATION, Target: Single Enemy

**Skill - "Mutationswirbel"**:
- Cost: 5, Power: 75, Type: MUTATION, Target: All Enemies
- Effect: 20% chance to apply random debuff to each hit enemy

---

## 24. SOLARISTO (EPIC, Caster)

**Type**: FEUER + HIMMEL
**Role**: Fire AoE Damage
**Evolution**: None

**Stats L1**: 340 / 20 / 20 / 20 / 41
**Stats L15**: 602 / 35 / 35 / 35 / 73

**Basic Attack**:
- Cost: 0, Power: 40, Type: FEUER, Target: Single Enemy

**Skill - "Sonnenkamm"**:
- Cost: 4, Power: 75, Type: FEUER, Target: All Enemies
- Effect: 20% chance to Burn each target

---

## 25. DOTA-CHIMÄRE 1 (LEG, Attacker)

**Type**: MUTATION
**Role**: Legendary Hybrid DPS
**Evolution**: Can transform to Form 2 (cosmetic/alternative)

**Stats L1**: 380 / 45 / 22 / 22 / 23
**Stats L15**: 699 / 83 / 40 / 40 / 42

**Basic Attack**:
- Cost: 0, Power: 40, Type: MUTATION, Target: Single Enemy

**Skill - "Bestienkralle"**:
- Cost: 5, Power: 90, Type: MUTATION, Target: Single Enemy
- Effect: 15% chance to immediately execute another Basic Attack

---

## 26. DOTA-CHIMÄRE 2 (LEG, Attacker)

**Type**: MUTATION + DUNKEL
**Role**: Dark Hybrid DPS
**Evolution**: Alternative form of Chimäre 1

**Stats L1**: 380 / 45 / 22 / 22 / 23
**Stats L15**: 699 / 83 / 40 / 40 / 42

**Basic Attack**:
- Cost: 0, Power: 40, Type: DUNKEL, Target: Single Enemy

**Skill - "Chaosbiss"**:
- Cost: 5, Power: 85, Type: DUNKEL, Target: Random Enemy
- Effect: +50% damage if target has DoT active

---

## 27. SPÖRM (EPIC, Support)

**Type**: MUTATION
**Role**: Breeding God / Mutation Catalyst
**Evolution**: None (unique)

**Stats L1**: 400 / 20 / 27 / 20 / 28
**Stats L15**: 708 / 35 / 48 / 35 / 50

**Basic Attack**:
- Cost: 0, Power: 40, Type: MUTATION, Target: Single Enemy

**Skill - "Genfunke"**:
- Cost: 4, Power: 0, Type: MUTATION, Target: Single Ally
- Effect: +20% Crit Chance and +20% FOKUS for 1 round

---

## 28. ANIMASKU (LEG, Caster)

**Type**: DUNKEL
**Role**: Trickster / Illusionist
**Evolution**: None

**Stats L1**: 380 / 22 / 22 / 22 / 46
**Stats L15**: 699 / 40 / 40 / 40 / 85

**Basic Attack**:
- Cost: 0, Power: 40, Type: DUNKEL, Target: Single Enemy

**Skill - "Maskenfluch"**:
- Cost: 5, Power: 80, Type: DUNKEL, Target: Single Enemy
- Effect: 30% chance to Stun target for 1 round

---

## 29. GREMGOLD (MYTH, Loot/Support)

**Type**: HIMMEL + GESTEIN
**Role**: Mythic Gold Farmer
**Evolution**: From Aurumander

**Stats L1**: 480 / 24 / 32 / 24 / 32
**Stats L15**: 917 / 46 / 61 / 46 / 61

**Basic Attack**:
- Cost: 0, Power: 40, Type: HIMMEL, Target: Single Enemy

**Skill - "Goldsturm"**:
- Cost: 5, Power: 75, Type: HIMMEL, Target: All Enemies
- Effect: Battles with Gremgold give +15% extra Shells (passive meta effect)

---

## 30. KODAXOS (MYTH, Caster)

**Type**: ZEIT + DUNKEL
**Role**: Endgame Control
**Evolution**: None (unique Mythic)

**Stats L1**: 400 / 24 / 24 / 24 / 48
**Stats L15**: 764 / 46 / 46 / 46 / 92

**Basic Attack**:
- Cost: 0, Power: 40, Type: ZEIT, Target: Single Enemy

**Skill - "Zeitversiegelung"**:
- Cost: 6, Power: 0, Type: ZEIT, Target: Single Enemy
- Effect: Target can only use Basic Attack next round (skills locked)

---

## 31. WOLLZ (COM, Tank)

**Type**: NATUR
**Role**: Early Tank / Damage Reduction
**Evolution**: Potentially to "Wollhorn" (future)

**Stats L1**: 400 / 15 / 25 / 10 / 10
**Stats L15**: 624 / 23 / 39 / 16 / 16

**Basic Attack**:
- Cost: 0, Power: 40, Type: NATUR, Target: Single Enemy

**Skill - "Wollwall"**:
- Cost: 3, Power: 0, Type: NATUR, Target: Team
- Effect: 5% damage reduction for entire team for 2 rounds

---

## 32. KIESEL (COM, Tank)

**Type**: GESTEIN
**Role**: Simple Tank / CC
**Evolution**: Pre-evolution of Krustein (optional lore)

**Stats L1**: 400 / 15 / 25 / 10 / 10
**Stats L15**: 624 / 23 / 39 / 16 / 16

**Basic Attack**:
- Cost: 0, Power: 40, Type: GESTEIN, Target: Single Enemy

**Skill - "Steinwurf"**:
- Cost: 3, Power: 65, Type: GESTEIN, Target: Single Enemy
- Effect: 15% chance to Stun for 1 round

---

## 33. FUNKI (COM, Attacker)

**Type**: ELEKTRO
**Role**: Early Electric Chain Attacker
**Evolution**: Potential own evolution line (future)

**Stats L1**: 250 / 30 / 15 / 15 / 15
**Stats L15**: 390 / 47 / 23 / 23 / 23

**Basic Attack**:
- Cost: 0, Power: 40, Type: ELEKTRO, Target: Single Enemy

**Skill - "Funkenkette"**:
- Cost: 3, Power: 60, Type: ELEKTRO, Target: Random Enemy
- Effect: Chains to up to 3 targets (Power -20% per jump)

---

## 34. SCHATTENPRANK (EPIC, Caster)

**Type**: DUNKEL
**Role**: Trick Debuffer
**Evolution**: None

**Stats L1**: 340 / 20 / 20 / 20 / 41
**Stats L15**: 602 / 35 / 35 / 35 / 73

**Basic Attack**:
- Cost: 0, Power: 40, Type: DUNKEL, Target: Single Enemy

**Skill - "Dunkler Streich"**:
- Cost: 4, Power: 75, Type: DUNKEL, Target: Single Enemy
- Effect: 20% chance to reduce SPD and FOKUS by 20% for 2 rounds

---

## 35. KRISTALLSPITZ (EPIC, Tank)

**Type**: GESTEIN
**Role**: Offensive Tank / Spiker
**Evolution**: None

**Stats L1**: 540 / 20 / 34 / 14 / 13
**Stats L15**: 956 / 35 / 60 / 25 / 23

**Basic Attack**:
- Cost: 0, Power: 40, Type: GESTEIN, Target: Single Enemy

**Skill - "Kristallpanzer"**:
- Cost: 4, Power: 0, Type: GESTEIN, Target: Self
- Effect: DEF +50% for 2 rounds, but SPD -20%

---

## 36. MAGMALEIM (UNC, Tank)

**Type**: FEUER + SCHLEIM
**Role**: DoT Tank
**Evolution**: None

**Stats L1**: 440 / 16 / 28 / 11 / 11
**Stats L15**: 717 / 26 / 46 / 18 / 18

**Basic Attack**:
- Cost: 0, Power: 40, Type: FEUER, Target: Single Enemy

**Skill - "Lava-Schleier"**:
- Cost: 4, Power: 60, Type: FEUER, Target: All Enemies
- Effect: 20% chance to Burn each target

---

## 37. DORNLING (UNC, Tank)

**Type**: NATUR + GESTEIN
**Role**: Thorn Tank
**Evolution**: From Blattling → evolves from/to Moosherz (flexible chain)

**Stats L1**: 440 / 16 / 28 / 11 / 11
**Stats L15**: 717 / 26 / 46 / 18 / 18

**Basic Attack**:
- Cost: 0, Power: 40, Type: NATUR, Target: Single Enemy

**Skill - "Dornenrüstung"**:
- Cost: 3, Power: 0, Type: NATUR, Target: Self
- Effect: 20% of damage taken reflects back to attacker for 2 rounds

---

## 38. MIWOW (UNC, Speedster)

**Type**: HIMMEL
**Role**: Sky Speed Attacker
**Evolution**: None

**Stats L1**: 280 / 22 / 16 / 28 / 16
**Stats L15**: 456 / 36 / 26 / 46 / 26

**Basic Attack**:
- Cost: 0, Power: 40, Type: HIMMEL, Target: Single Enemy

**Skill - "Luftsprung"**:
- Cost: 3, Power: 65, Type: HIMMEL, Target: Single Enemy
- Effect: 25% chance to grant self SPD +20%

---

## 39. MOOSHERZ (UNC, Support)

**Type**: NATUR
**Role**: Healer/Tank Hybrid
**Evolution**: End form of Blattling/Dornling chain

**Stats L1**: 330 / 16 / 22 / 16 / 23
**Stats L15**: 538 / 26 / 36 / 26 / 37

**Basic Attack**:
- Cost: 0, Power: 40, Type: NATUR, Target: Single Enemy

**Skill - "Herzheilung"**:
- Cost: 3, Power: 0, Type: NATUR, Target: Single Ally
- Effect: Heals 30% maxHP

---

## 40. TICK-TOCK (COM, Caster)

**Type**: ZEIT
**Role**: Basic Time Support
**Evolution**: Potential connection to Chronowurm/Chronowl line

**Stats L1**: 250 / 15 / 15 / 15 / 30
**Stats L15**: 390 / 23 / 23 / 23 / 47

**Basic Attack**:
- Cost: 0, Power: 40, Type: ZEIT, Target: Single Enemy

**Skill - "Zeitsprung"**:
- Cost: 3, Power: 0, Type: ZEIT, Target: Single Ally
- Effect: Target's next action goes first in next round (ignores SPD)

---

## 41. BLATTLING (COM, Balanced)

**Type**: NATUR
**Role**: Early Hybrid
**Evolution**: → Dornling → Moosherz (nature evolution chain)

**Stats L1**: 300 / 20 / 20 / 15 / 15
**Stats L15**: 468 / 31 / 31 / 23 / 23

**Basic Attack**:
- Cost: 0, Power: 40, Type: NATUR, Target: Single Enemy

**Skill - "Blattsalve"**:
- Cost: 3, Power: 65, Type: NATUR, Target: Single Enemy
- Effect: 10% chance to Bleed

---

## 42. STAHLFLÜGEL (RAR, Attacker)

**Type**: HIMMEL + GESTEIN
**Role**: Offensive Flyer
**Evolution**: None

**Stats L1**: 300 / 36 / 18 / 18 / 18
**Stats L15**: 510 / 61 / 31 / 31 / 31

**Basic Attack**:
- Cost: 0, Power: 40, Type: HIMMEL, Target: Single Enemy

**Skill - "Stahlsturz"**:
- Cost: 4, Power: 80, Type: HIMMEL, Target: Single Enemy
- Effect: +20% damage vs NATUR and SCHLEIM types

---

## 43. NACHTWIND (RAR, Speedster)

**Type**: DUNKEL + HIMMEL
**Role**: Assassin / Burst
**Evolution**: From Nachtschleich

**Stats L1**: 300 / 24 / 18 / 30 / 18
**Stats L15**: 510 / 41 / 31 / 51 / 31

**Basic Attack**:
- Cost: 0, Power: 40, Type: DUNKEL, Target: Single Enemy

**Skill - "Finsterböe"**:
- Cost: 4, Power: 75, Type: DUNKEL, Target: Single Enemy
- Effect: 30% chance to Slow

---

## 44. SHUWATTE (MYTH, Tank)

**Type**: NATUR + HIMMEL
**Role**: Mythic Team Tank / Cloud Shield
**Evolution**: None (unique Mythic)

**Stats L1**: 640 / 24 / 40 / 16 / 16
**Stats L15**: 1222 / 46 / 76 / 31 / 31

**Basic Attack**:
- Cost: 0, Power: 40, Type: HIMMEL, Target: Single Enemy

**Skill - "Wolkenkokon"**:
- Cost: 5, Power: 0, Type: HIMMEL, Target: Team
- Effect: -30% incoming damage for entire team for 1 round

---

## 45. FLORA (MYTH, Support)

**Type**: NATUR
**Role**: Mythic Healer God (Dog)
**Evolution**: None (unique Mythic)

**Stats L1**: 480 / 24 / 32 / 24 / 32
**Stats L15**: 917 / 46 / 61 / 46 / 61

**Basic Attack**:
- Cost: 0, Power: 40, Type: NATUR, Target: Single Enemy

**Skill - "Seelenpfote"**:
- Cost: 5, Power: 0, Type: NATUR, Target: All Allies
- Effect: Heals all 20% maxHP and removes 1 debuff from each

---

## 46. AIKA (MYTH, Caster)

**Type**: ZEIT
**Role**: Mythic Offense/Support (Dog)
**Evolution**: None (unique Mythic)

**Stats L1**: 400 / 24 / 24 / 24 / 48
**Stats L15**: 764 / 46 / 46 / 46 / 92

**Basic Attack**:
- Cost: 0, Power: 40, Type: ZEIT, Target: Single Enemy

**Skill - "Zeitklinge"**:
- Cost: 6, Power: 90, Type: ZEIT, Target: Single Enemy
- Effect: Ignores 40% DEF; if kill → team gains +1 crystal next round

---

## EVOLUTION CHAINS SUMMARY

```
MUTATION EVOLUTIONS (requires Spörm):
Pobbly → Pobshow (MYTH)
Glimmu → Gliffer (MYTH)
Rasier → Rasierditsch (MYTH)

ITEM EVOLUTIONS:
Lumifell → Lumastar (EPIC, via Sternenstaub)

NATURAL EVOLUTIONS:
Krustein → Aegiron (RAR)
Chronowurm → Chronowl (EPIC)
Aurumander → Gremgold (MYTH)
Nachtschleich → Nachtwind (RAR)
Blattling → Dornling → Moosherz (UNC chain)

EVENT/COSMETIC:
Pykitty ↔ CandyCat (event form)
Dota-Chimäre 1 ↔ Dota-Chimäre 2 (alternative forms)

UNIQUE MYTHICS (no evolution):
Kodaxos, Shuwatte, Flora, Aika, Vortexel, Animasku
```

---

## RARITY DISTRIBUTION

- **Common (COM)**: 15 Eggos
- **Uncommon (UNC)**: 9 Eggos
- **Rare (RAR)**: 6 Eggos
- **Epic (EPIC)**: 8 Eggos
- **Legendary (LEG)**: 2 Eggos
- **Mythic (MYTH)**: 6 Eggos

**Total**: 46 Eggos

---

## TYPE DISTRIBUTION

- **NEUTRAL**: 3 (Randal, CandyCat, Pobbly base)
- **NATUR**: 7 (Lumifell, Blattling, Wollz, Moosherz, Dornling, Flora, Shuwatte)
- **FEUER**: 4 (Pykitty, Aurumander, Solaristo, Magmaleim)
- **WASSER**: 1 (Morfrosch)
- **ELEKTRO**: 4 (Glimmu, Gliffer, Funki, + combos)
- **GESTEIN**: 10 (Rasier, Krustein, Aegiron, Kiesel, Kristallspitz, Stahlflügel, Gremgold, + combos)
- **DUNKEL**: 8 (Nachtschleich, Nachtwind, Trassy, Schattenprank, Animasku, Hypnofalter, + combos)
- **HIMMEL**: 9 (Lumastar, Chronowl, Solaristo, Miwow, Stahlflügel, Gremgold, Shuwatte, + combos)
- **SCHLEIM**: 3 (Pobbly, Pobshow, Magmaleim)
- **ZEIT**: 8 (Chronowurm, Chronowl, Tick-Tock, Psiphon, Prismad, Kodaxos, Aika, Vortexel)
- **MUTATION**: 7 (Pobshow, Gliffer, Rasierditsch, Spörm, Vortexel, Dota-Chimären)

---

## END OF EGGO DATABASE

**Version**: 1.0
**Last Updated**: 2025-11-17
**Status**: Complete & Ready for Implementation

**Next**: See `COMBAT_SYSTEM.md` for battle mechanics, `STORY.md` for narrative, `SYSTEMS.md` for breeding/economy.

---
