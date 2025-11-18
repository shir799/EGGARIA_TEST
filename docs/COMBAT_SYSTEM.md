# EGGARIA - COMBAT SYSTEM (COMPLETE)

## 0. CORE COMBAT PRINCIPLES

**Battle Format**: 3v3 turn-based combat
**Resource**: Crystals (shared team resource pool)
**Win Condition**: Reduce all enemy Eggos to 0 HP

---

## 1. CRYSTAL SYSTEM

### 1.1 Crystal Pool
- Each team has a **shared crystal pool** (NOT per Eggo)
- Starting crystals: **4** (configurable per game mode)
- Crystals refill at **start of each round**: +4 crystals
- Max crystal cap: **12** (configurable)

### 1.2 Crystal Usage
- **Basic Attack**: 0 crystals (always available)
- **Skills**: 1-7 crystals depending on power
  - 1-3: Spam skills (common)
  - 4-5: Strong skills (rare/epic)
  - 6-7: Ultimate skills (legendary/myth)

### 1.3 Crystal Management
```
RULE: You can only use a skill if you have enough crystals in the pool.

Example:
- Team has 8 crystals
- Eggo uses Skill (Cost: 5)
- Team now has 3 crystals
- Next Eggo can only use skills costing ≤3 crystals or Basic Attack
```

---

## 2. TURN ORDER & SPEED

### 2.1 Speed Calculation
At the start of each round:
1. Calculate each Eggo's **effective SPEED** (base + buffs/debuffs)
2. Sort all living Eggos by SPEED (highest first)
3. In case of tie: random order

### 2.2 Turn Execution
```
ROUND STRUCTURE:
1. Refill crystals for both teams (+4 each)
2. Calculate turn order
3. Execute turns in speed order
4. Apply end-of-round effects (DoTs, buff timers)
5. Check win condition
6. If battle continues → next round
```

### 2.3 Speed Modifiers
- **Buffs**: SPD +X% (from skills)
- **Debuffs**: Slow, Paralyze (SPD -30% to -50%)
- **Status**: Stunned/Sleeping = skip turn entirely

---

## 3. DAMAGE CALCULATION

### 3.1 Base Damage Formula
```python
# Basic damage calculation
RAW_DAMAGE = (ATK_attacker / DEF_defender) * SKILL_POWER * TYPE_MULTIPLIER

# With randomness
ACTUAL_DAMAGE = RAW_DAMAGE * random(0.85, 1.15)

# Critical hit
if CRIT:
    ACTUAL_DAMAGE *= 1.5  # 150% damage

# Apply to HP
TARGET.HP -= round(ACTUAL_DAMAGE)
```

### 3.2 Detailed Formula Components

**ATK_attacker**:
- Base ATK stat
- + ATK buffs (e.g., +25% from buff)
- - ATK debuffs (e.g., -20% from burn)

**DEF_defender**:
- Base DEF stat
- + DEF buffs (e.g., +40% from shield)
- - DEF debuffs (e.g., -20% from armor break)
- Some skills ignore % of DEF

**SKILL_POWER**:
- Basic Attack: 40
- Skills: 60-90 (varies by skill)

**TYPE_MULTIPLIER**:
- Super Effective: 1.5x
- Neutral: 1.0x
- Not Very Effective: 0.75x
- (See TYPE CHART below)

**CRIT Chance**:
```python
BASE_CRIT = 5%  # Everyone has 5% base crit
ACTUAL_CRIT = BASE_CRIT + (FOKUS / 200)

# Example:
# FOKUS = 40 → CRIT = 5% + 20% = 25%
# FOKUS = 92 → CRIT = 5% + 46% = 51%
```

### 3.3 DEF Penetration/Ignore
Some skills ignore a % of DEF:
```python
# Normal
DAMAGE = ATK / DEF

# With 40% DEF ignore (e.g., Aika's Zeitklinge)
EFFECTIVE_DEF = DEF * 0.6
DAMAGE = ATK / EFFECTIVE_DEF
```

---

## 4. TYPE SYSTEM

### 4.1 All Types
1. NEUTRAL
2. NATUR (Nature)
3. FEUER (Fire)
4. WASSER (Water/Ice)
5. ELEKTRO
6. GESTEIN (Rock/Metal/Crystal)
7. DUNKEL (Dark/Shadow/Psychic)
8. HIMMEL (Sky/Light/Holy)
9. SCHLEIM (Slime)
10. ZEIT (Time)
11. MUTATION

### 4.2 Type Effectiveness Chart

```
SUPER EFFECTIVE (1.5x damage):
FEUER → NATUR, SCHLEIM
WASSER → FEUER, GESTEIN
NATUR → WASSER, GESTEIN
ELEKTRO → WASSER, HIMMEL
GESTEIN → FEUER, ELEKTRO
DUNKEL → HIMMEL, ZEIT
HIMMEL → DUNKEL, NATUR
SCHLEIM → (none specific, but resists physical)

NOT VERY EFFECTIVE (0.75x damage):
FEUER → WASSER
WASSER → NATUR
NATUR → FEUER
ELEKTRO → GESTEIN
GESTEIN → NATUR
DUNKEL → NEUTRAL
HIMMEL → GESTEIN

NEUTRAL (1.0x):
- All other combinations
- NEUTRAL → everything
- ZEIT → everything (time is neutral)
- MUTATION → everything (chaos is unpredictable)
```

### 4.3 Dual Types
If an Eggo has 2 types (e.g., Pobshow = SCHLEIM + MUTATION):
- **Offensive**: Skill uses its designated type
- **Defensive**: Both types apply
  - If weak to both types: 1.5 × 1.5 = 2.25x damage taken
  - If weak to one, resistant to other: 1.5 × 0.75 = 1.125x
  - Etc.

---

## 5. STATUS EFFECTS & DEBUFFS

### 5.1 Damage Over Time (DoT)

**BURN**:
- Duration: 2 rounds
- Damage: 4% of target's maxHP per round
- Additional: -10% ATK while burning
- Source: Fire skills

**BLEED**:
- Duration: 2 rounds
- Damage: 5% of target's maxHP per round
- Can stack (multiple bleeds = multiple ticks)
- Source: Physical/Nature skills

**POISON** (if implemented):
- Duration: 3 rounds
- Damage: 3% maxHP per round
- Source: Nature/Mutation skills

### 5.2 Crowd Control (CC)

**STUN**:
- Duration: 1 round
- Effect: Target skips their turn completely
- No actions possible

**SLEEP**:
- Duration: 1-2 rounds
- Effect: Target skips turn
- **Breaks on damage**: If hit, wakes up immediately
- Source: Hypnofalter, etc.

**CONFUSE**:
- Duration: 2 rounds
- Effect: 50% chance to miss/fail action each turn
- Source: Trassy, CandyCat

**PARALYZE/SLOW**:
- Duration: 1-2 rounds
- Effect: SPD reduced by 30-50%
- Results in later turn order
- Source: Elektro skills, Morfrosch

### 5.3 Stat Modifiers

**ATK Buff/Debuff**:
- Examples: +25% ATK for 2 rounds
- Stacks multiplicatively with base

**DEF Buff/Debuff**:
- Examples: +40% DEF, -20% DEF
- Crucial for tank/burst strategies

**SPD Buff/Debuff**:
- Changes turn order
- Examples: +20% SPD (goes earlier)

**FOKUS Buff/Debuff**:
- Affects crit chance and skill accuracy
- Examples: +20% FOKUS for 1 round

### 5.4 Special Effects

**SHIELD/BARRIER**:
- Absorbs X damage before HP is affected
- Example: "Shield = 20% maxHP for 2 rounds"
- Can be broken before duration ends

**REFLECT/THORNS**:
- Returns X% of damage taken to attacker
- Example: "20% of damage taken reflects back"

**TAUNT/AGGRO**:
- Forces enemies to target this Eggo
- Used by tanks (Randal, Aegiron)

**HEAL**:
- Restores HP
- Can target self or allies
- Examples: "Heal 25% maxHP", "Heal all allies 15% maxHP"

**DEBUFF CLEANSE**:
- Removes 1 or more debuffs
- Example: Lumifell's "Sanftes Leuchten" removes 1 debuff

**BUFF STRIP**:
- Removes enemy buffs
- Example: Kodaxos "Zeitcodebruch" removes all buffs from target

---

## 6. SKILL TARGETING

### 6.1 Target Types

**Single Enemy**:
- Most common
- Player selects target
- AI uses priority (lowest HP, highest threat, etc.)

**Random Enemy**:
- Player has no control
- Hits random living enemy
- Example: Funki "Funkenkette", Dota-Chimäre 2

**All Enemies (AoE)**:
- Hits entire enemy team
- Usually lower power than single-target
- Example: Solaristo "Sonnenkamm", Vortexel "Mutationswirbel"

**Single Ally**:
- Heals or buffs one teammate
- Example: CandyCat "Zuckerschub"

**All Allies (Team)**:
- Affects entire team
- Example: Flora "Seelenpfote", Aegiron "Eiserner Wall"

**Self**:
- Only affects the caster
- Example: Krustein "Harte Schale"

### 6.2 Chain/Multi-Hit

**Chain Attacks**:
```
Funki "Funkenkette":
- Cost: 3
- Hits 1 enemy
- Then jumps to another random enemy (Power -20%)
- Can jump up to 3 times total
- Example: 60 → 48 → 38.4 damage
```

**Multi-Hit**:
```
Rasierditsch "Rasiersturm":
- Hits same target 3-5 times
- Each hit can apply Bleed
- Each hit calculated separately (can crit individually)
```

---

## 7. BUFF/DEBUFF DURATION & STACKING

### 7.1 Duration Tracking
```python
# At end of each round:
for buff in active_buffs:
    buff.duration -= 1
    if buff.duration <= 0:
        remove_buff(buff)

# Same for debuffs
```

### 7.2 Stacking Rules

**Most buffs/debuffs DO NOT stack** (same type):
- If target already has ATK +25%, new ATK +20% overwrites
- Exception: Use highest value OR refresh duration

**Bleeds and DoTs CAN stack**:
- Multiple bleeds = multiple damage ticks
- Example: 2 bleeds = 5% + 5% = 10% maxHP per round

**Shields DO NOT stack**:
- New shield replaces old shield

---

## 8. SPECIAL MECHANICS

### 8.1 Extra Turn/Action
```
Chronowl "Zeitfeder":
- Cost: 4
- Gives one ally an immediate extra action
- Target acts again RIGHT NOW (before next in turn order)
```

### 8.2 Turn Delay/Skip
```
Chronowurm "Zeitbiss":
- 30% chance to push enemy's action to end of next round
```

### 8.3 Skill Lock
```
Trassy "Schattentruhe":
- Cost: 5
- Locks 1 enemy skill for 2 rounds
- Enemy can only use Basic Attack and their other skill
```

Kodaxos "Leerenstunde":
- Cost: 7
- ALL enemies can only Basic Attack next round
```

### 8.4 Crystal Manipulation
```
Psiphon "Gedankenspitze":
- Cost: 3
- Deals damage
- Steals 1 crystal from enemy pool → your pool
```

### 8.5 Resurrection/Revival
(Currently not implemented, but possible future mechanic)

### 8.6 Damage Redistribution
```
Aegiron "Eiserner Wall":
- Absorbs portion of damage for team
- Acts as team-wide damage reduction
```

---

## 9. END-OF-ROUND SEQUENCE

```python
# After all Eggos have acted in a round:

1. Apply DoT damage:
   - Burn: 4% maxHP
   - Bleed: 5% maxHP per stack
   - Poison: 3% maxHP
   - Check if anyone dies from DoT

2. Tick down buff/debuff durations:
   - duration -= 1
   - Remove if duration <= 0

3. Apply regeneration (if any):
   - Flora "Naturgeist": team regen per round

4. Check win condition:
   - If all Eggos on one side dead → battle ends

5. If battle continues:
   - Proceed to next round
   - Refill crystals (+4 each team)
```

---

## 10. BATTLE START SEQUENCE

```python
1. Load teams (3v3)
2. Initialize crystal pools (4 each)
3. Apply pre-battle buffs (if any)
4. Calculate initial turn order (by SPEED)
5. Start Round 1
```

---

## 11. AI BEHAVIOR (for PvE/Auto)

### 11.1 Target Selection
```
Priority (highest to lowest):
1. Low HP enemies (< 30% HP)
2. Enemies with type weakness to this Eggo
3. Support/Healer enemies
4. Random
```

### 11.2 Skill Usage
```
AI crystal management:
- If crystals >= 6: Use ultimate skill (if available)
- If crystals >= 4: Use strong skill
- If crystals >= 2: Use cheap skill
- Else: Basic Attack

AI also considers:
- Don't waste heal if all full HP
- Prioritize buffs at battle start
- Use CC on high-threat targets
```

---

## 12. EXAMPLE BATTLE (Full Round)

### Setup:
**Team A**: Pobbly, Glimmu, Lumifell
**Team B**: Krustein, Nachtschleich, Hypnofalter

**Starting Crystals**: Both teams = 4

---

### ROUND 1

**Crystal Refill**:
- Team A: 4 + 4 = 8
- Team B: 4 + 4 = 8

**Turn Order (by SPEED)**:
1. Nachtschleich (SPD 28) - Team B
2. Glimmu (SPD 25) - Team A
3. Lumifell (SPD 15) - Team A
4. Hypnofalter (SPD 18) - Team B
5. Pobbly (SPD 15) - Team A
6. Krustein (SPD 10) - Team B

---

**Turn 1: Nachtschleich**
- Uses "Schattenhieb" (Cost: 3) on Glimmu
- Team B crystals: 8 - 3 = 5
- Damage calculation:
  ```
  ATK = 22, DEF_target = 15
  POWER = 70
  TYPE = DUNKEL → ELEKTRO (neutral) = 1.0x

  RAW = (22 / 15) * 70 * 1.0 = 102.7
  ACTUAL = 102.7 * random(0.85-1.15) ≈ 95 damage

  Glimmu HP: 250 - 95 = 155 HP
  ```
- 25% Bleed check: FAILS (no bleed)

---

**Turn 2: Glimmu**
- Uses "Funkenzwick" (Cost: 3) on Nachtschleich
- Team A crystals: 8 - 3 = 5
- Damage calculation:
  ```
  ATK = 20, DEF = 16
  POWER = 60
  TYPE = ELEKTRO → DUNKEL (neutral) = 1.0x

  RAW = (20 / 16) * 60 * 1.0 = 75
  ACTUAL ≈ 72 damage

  Nachtschleich HP: 280 - 72 = 208 HP
  ```
- 25% Slow check: SUCCESS
  - Nachtschleich gets "Slow" debuff
  - SPD -30% for 1 round
  - (Affects next round's turn order)

---

**Turn 3: Lumifell**
- Uses "Sanftes Leuchten" (Cost: 3) on Glimmu
- Team A crystals: 5 - 3 = 2
- Effect:
  ```
  Heals Glimmu 25% maxHP = 250 * 0.25 = 62.5 ≈ 63 HP
  Glimmu HP: 155 + 63 = 218 HP (capped at 250)

  Removes 1 debuff (none present)
  ```

---

**Turn 4: Hypnofalter**
- Uses "Traumschleier" (Cost: 4) on Lumifell
- Team B crystals: 5 - 4 = 1
- Effect:
  ```
  30% Sleep check: SUCCESS
  Lumifell gets "Sleep" for 2 rounds
  (Will skip next turn unless hit)
  ```

---

**Turn 5: Pobbly**
- Uses "Schalenstoß" (Cost: 3) on Krustein
- Team A crystals: 2 - 3 = -1 → NOT ENOUGH
- **Falls back to Basic Attack** (Cost: 0)
- Team A crystals: still 2
- Damage:
  ```
  ATK = 20, DEF = 25
  POWER = 40
  TYPE = SCHLEIM → GESTEIN (neutral) = 1.0x

  RAW = (20 / 25) * 40 * 1.0 = 32
  ACTUAL ≈ 30 damage

  Krustein HP: 400 - 30 = 370 HP
  ```

---

**Turn 6: Krustein**
- Wants to use "Harte Schale" (Cost: 3)
- Team B crystals: 1 - 3 = -2 → NOT ENOUGH
- **Falls back to Basic Attack** (Cost: 0)
- Targets Pobbly
- Damage:
  ```
  ATK = 15, DEF = 20
  POWER = 40
  TYPE = GESTEIN → SCHLEIM (neutral) = 1.0x

  RAW = (15 / 20) * 40 * 1.0 = 30
  ACTUAL ≈ 28 damage

  Pobbly HP: 300 - 28 = 272 HP
  ```

---

### END OF ROUND 1

**Apply DoTs**: None active

**Tick Buffs/Debuffs**:
- Nachtschleich "Slow": 1 round remaining → 0 (expires next round end)
- Lumifell "Sleep": 2 rounds → 1 round

**Check Win**: All Eggos alive → Continue

**Final Crystals**:
- Team A: 2
- Team B: 1

---

### ROUND 2 START

**Crystal Refill**:
- Team A: 2 + 4 = 6
- Team B: 1 + 4 = 5

**Turn Order** (recalculated):
- Nachtschleich still has "Slow" (SPD -30%)
  - Effective SPD: 28 * 0.7 = 19.6
- New order:
  1. Glimmu (25)
  2. Hypnofalter (18)
  3. Nachtschleich (19.6 → but slow)
  4. Pobbly (15)
  5. Krustein (10)
  6. Lumifell (SKIPS - asleep)

(Battle continues...)

---

## 13. VICTORY CONDITIONS

**Normal Battle**:
- All enemy Eggos reach 0 HP → You win
- All your Eggos reach 0 HP → You lose

**Arena/Ranked**:
- Same as above
- Bonus points for: Turns taken, HP remaining, Eggos surviving

**Boss Battles**:
- May have special conditions (e.g., "Survive 10 rounds", "Don't let boss heal")

---

## 14. POST-BATTLE REWARDS

```python
BASE_SHELLS = 100 * (enemy_level + rarity_bonus)
BASE_XP = 50 * enemy_level

# Multiply by modifiers:
if has_Gremgold_in_team:
    SHELLS *= 1.15

if has_Aurumander_in_team:
    SHELLS *= 1.10

if used_Aurumander_Goldschnitt:
    SHELLS *= 1.20 (stacks)

# Distribute XP to participating Eggos:
for eggo in team:
    if eggo.participated:
        eggo.gain_xp(BASE_XP / 3)
```

---

## 15. BALANCE NOTES

### 15.1 Crystal Economy
- 4 crystals/round allows ~1 big skill or 2 small skills
- Encourages mixing Basic Attacks with skills
- Prevents endless spam of ultimates

### 15.2 Speed Meta
- SPEED determines turn order
- Fast Eggos (Glimmu, Nachtschleich) can burst before tanks act
- Slow tanks (Krustein, Aegiron) need survivability

### 15.3 Type Balance
- No type is unbeatable
- Dual-type Eggos have more coverage but also more weaknesses
- NEUTRAL and ZEIT are safe, flexible picks

### 15.4 Mythic Power
- Mythics have best stats and skills
- But: Expensive to evolve, require Spörm or rare items
- Commons/Uncommons can still win with strategy

---

## 16. ADVANCED STRATEGIES

### 16.1 Team Synergies

**3-Type Coverage**:
- Build team to cover multiple type weaknesses
- Example: FEUER + WASSER + ELEKTRO

**Role Balance**:
- 1 Tank, 1 DPS, 1 Support/Healer
- Example: Aegiron (tank) + Gliffer (DPS) + Flora (heal)

**Speed Tiers**:
- Have at least 1 fast Eggo to act first
- 1 medium for mid-round control
- 1 slow tank to cleanup

### 16.2 Crystal Combos

**Turn 1 Burst**:
- Start with 8 crystals
- Fast Eggo uses 5-cost ultimate
- Second Eggo uses 3-cost skill
- = 8 crystals for massive early damage

**Sustain Strat**:
- Use cheap 2-3 cost skills
- Save crystals for clutch heals/shields
- Outlast opponent

### 16.3 CC Chains

**Stun → Burst**:
- Kiesel stuns (Cost: 3)
- Gliffer crits stunned target (Cost: 5)
- = 8 crystals, massive damage

**Sleep → Setup**:
- Hypnofalter sleeps enemy healer
- Your team focuses other enemies
- Healer wakes up too late

---

## 17. TESTING CHECKLIST

For AI implementation, test:
- [ ] Crystal refill works correctly
- [ ] Turn order respects SPEED
- [ ] Damage formula outputs reasonable numbers
- [ ] Type chart applies correctly
- [ ] DoTs tick at end of round
- [ ] Buffs/debuffs expire properly
- [ ] CC effects (stun, sleep) skip turns
- [ ] Skills cost correct crystals
- [ ] Cannot use skill if not enough crystals
- [ ] Battle ends when one team dies
- [ ] XP and Shells distributed correctly

---

## END OF COMBAT SYSTEM DOCUMENTATION

**Version**: 1.0
**Last Updated**: 2025-11-17
**Status**: Complete & Ready for Implementation

---

**Next Steps**:
1. Implement damage calculation engine
2. Build turn-order system
3. Create status effect manager
4. Design battle UI
5. Add animations and VFX
6. Balance testing

---
