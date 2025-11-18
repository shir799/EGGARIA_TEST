# EGGARIA - ALL FORMULAS & CALCULATIONS

## QUICK REFERENCE GUIDE

This document contains all mathematical formulas used in Eggaria for easy implementation.

---

## 1. STAT CALCULATIONS

### 1.1 Level Progression (1-15)

```python
Stat(Level) = round(Stat(1) * (1 + growth * (Level - 1)))

# Growth rates by rarity:
COMMON:    growth = 0.04  (4% per level)
UNCOMMON:  growth = 0.045 (4.5% per level)
RARE:      growth = 0.05  (5% per level)
EPIC:      growth = 0.055 (5.5% per level)
LEGENDARY: growth = 0.06  (6% per level)
MYTHIC:    growth = 0.065 (6.5% per level)
```

**Example**:
```python
Pobbly (COM) - ATK at Level 1: 20
growth = 0.04

Level 5:  20 * (1 + 0.04 * 4) = 20 * 1.16 = 23.2 ≈ 23
Level 10: 20 * (1 + 0.04 * 9) = 20 * 1.36 = 27.2 ≈ 27
Level 15: 20 * (1 + 0.04 * 14) = 20 * 1.56 = 31.2 ≈ 31
```

### 1.2 Elite Progression (+1 to +10)

```python
Elite_Bonus = 0.02 * Elite_Level  # 2% per elite level

Stat_Elite(Level, Elite) = round(Stat(Level) * (1 + Elite_Bonus))
```

**Example**:
```python
Gliffer Level 15: ATK = 92

Elite +1:  92 * (1 + 0.02 * 1) = 92 * 1.02 = 93.84 ≈ 94
Elite +5:  92 * (1 + 0.02 * 5) = 92 * 1.10 = 101.2 ≈ 101
Elite +10: 92 * (1 + 0.02 * 10) = 92 * 1.20 = 110.4 ≈ 110
```

### 1.3 Stat Budget System

```python
# Each rarity has a total stat budget:
HP/10 + ATK + DEF + SPD + FOKUS = Budget

Budget(COMMON) = 100
Budget(UNCOMMON) = 110
Budget(RARE) = 120
Budget(EPIC) = 135
Budget(LEGENDARY) = 150
Budget(MYTHIC) = 160
```

**Example**:
```python
Pobbly (COM):
HP=300, ATK=20, DEF=20, SPD=15, FOKUS=15
300/10 + 20 + 20 + 15 + 15 = 30 + 70 = 100 ✓
```

---

## 2. DAMAGE CALCULATIONS

### 2.1 Base Damage Formula

```python
RAW_DAMAGE = (ATK_attacker / DEF_defender) * SKILL_POWER * TYPE_MULTIPLIER

# Add randomness
ACTUAL_DAMAGE = RAW_DAMAGE * random(0.85, 1.15)

# Critical hit
if CRIT:
    ACTUAL_DAMAGE *= 1.5

# Apply to HP
TARGET.HP -= round(ACTUAL_DAMAGE)
```

### 2.2 Type Effectiveness

```python
TYPE_MULTIPLIER:
  Super Effective: 1.5x
  Neutral:         1.0x
  Not Very Effective: 0.75x
```

**Type Chart**:
```
SUPER EFFECTIVE (1.5x):
FEUER → NATUR, SCHLEIM
WASSER → FEUER, GESTEIN
NATUR → WASSER, GESTEIN
ELEKTRO → WASSER, HIMMEL
GESTEIN → FEUER, ELEKTRO
DUNKEL → HIMMEL, ZEIT
HIMMEL → DUNKEL, NATUR

NOT VERY EFFECTIVE (0.75x):
FEUER → WASSER
WASSER → NATUR
NATUR → FEUER
ELEKTRO → GESTEIN
GESTEIN → NATUR
DUNKEL → NEUTRAL
HIMMEL → GESTEIN
```

### 2.3 Critical Hit Chance

```python
BASE_CRIT = 5%  # Everyone has 5% base crit

ACTUAL_CRIT_CHANCE = BASE_CRIT + (FOKUS / 200)

# Example:
FOKUS = 40 → CRIT = 5% + (40/200) = 5% + 20% = 25%
FOKUS = 92 → CRIT = 5% + (92/200) = 5% + 46% = 51%
```

### 2.4 DEF Penetration

```python
# Normal damage:
DAMAGE = ATK / DEF

# With X% DEF ignore:
EFFECTIVE_DEF = DEF * (1 - DEF_IGNORE_PERCENT)
DAMAGE = ATK / EFFECTIVE_DEF

# Example (40% DEF ignore, like Aika's Zeitklinge):
ATK = 46, DEF = 50, DEF_IGNORE = 0.40
EFFECTIVE_DEF = 50 * (1 - 0.40) = 50 * 0.6 = 30
DAMAGE = 46 / 30 = 1.53x multiplier instead of 46/50 = 0.92x
```

---

## 3. XP & LEVELING

### 3.1 XP Required per Level

```python
XP_required(level) = 100 * (level ^ 1.5)

# Examples:
Level 1 → 2:   100 * (2^1.5)  ≈ 282 XP
Level 2 → 3:   100 * (3^1.5)  ≈ 519 XP
Level 5 → 6:   100 * (6^1.5)  ≈ 1469 XP
Level 10 → 11: 100 * (11^1.5) ≈ 3648 XP
Level 14 → 15: 100 * (15^1.5) ≈ 5809 XP

# Total XP to reach Level 15: ~25,000 XP
```

### 3.2 XP Gain from Battles

```python
BASE_XP = 50 * enemy_level * rarity_multiplier

rarity_multiplier:
  COM:  1.0
  UNC:  1.2
  RAR:  1.5
  EPIC: 2.0
  LEG:  3.0
  MYTH: 5.0

# XP split among team:
XP_per_eggo = BASE_XP / 3
```

**Example**:
```python
Battle vs Level 10 Rare Eggo:
BASE_XP = 50 * 10 * 1.5 = 750 XP
Each of 3 team members gets: 750 / 3 = 250 XP
```

### 3.3 Token → XP Conversion

```python
1 Token = 500 XP (for that specific Eggo)
```

---

## 4. TOKEN SYSTEM

### 4.1 Tokens from Releasing Eggos

```python
Token_gain = base_token(rarity) * (1 + level_bonus)

base_token(COM)  = 1
base_token(UNC)  = 2
base_token(RAR)  = 5
base_token(EPIC) = 10
base_token(LEG)  = 20
base_token(MYTH) = 50

level_bonus = level / 100
```

**Example**:
```python
Release Level 15 Gliffer (MYTH):
base_token = 50
level_bonus = 15 / 100 = 0.15
Token_gain = 50 * (1 + 0.15) = 50 * 1.15 = 57.5 ≈ 58 Tokens
```

---

## 5. BREEDING SYSTEM

### 5.1 Breeding Costs

```python
# Token cost:
Token_cost_parent_1 = 10 tokens
Token_cost_parent_2 = 10 tokens
Total_tokens = 20 (combined)

# Shell cost:
rarity_value(COM) = 1
rarity_value(UNC) = 2
rarity_value(RAR) = 3
rarity_value(EPIC) = 4
rarity_value(LEG) = 5
rarity_value(MYTH) = 6

Shell_cost = 5000 * (rarity_1 + rarity_2)
```

**Example**:
```python
Breed Pobbly (COM) + Glimmu (COM):
Tokens: 10 Pobbly + 10 Glimmu = 20 total
Shells: 5000 * (1 + 1) = 10,000 Shells

Breed Gliffer (MYTH) + Flora (MYTH):
Tokens: 10 Gliffer + 10 Flora = 20 total
Shells: 5000 * (6 + 6) = 60,000 Shells
```

### 5.2 Mutation Chance (with Spörm)

```python
BASE_MUTATION = 10%

Bonuses:
+5% if Spörm is Level 15
+5% if Spörm is Elite +5
+10% if both parents are Elite +5
+1% per Prestige level (permanent)

MAX_MUTATION = 30% (base cap, Prestige can increase)
```

**Example**:
```python
Breed Pobbly + Spörm (Level 15, Elite +5):
BASE: 10%
Spörm Level 15: +5% → 15%
Spörm Elite +5: +5% → 20%
Prestige Level 3: +3% → 23%

23% chance to hatch Pobshow instead of Pobbly!
```

### 5.3 Hatch Time

```python
Hatch_Time = 30 minutes (real time)

# Speed-up options:
Premium Gems: 1 gem per minute remaining
Hatch Booster: -50% time (15 minutes)
```

---

## 6. CLICKER MECHANIC

### 6.1 Manual Click Rewards

```python
Click_reward = base_rate * click_multiplier

base_rate = 1 ECcoin per click

click_multiplier = 1.0 + upgrades + team_bonus + prestige_bonus
```

### 6.2 Auto-Click (Passive)

```python
Auto_click_rate = clicks_per_second * base_rate * auto_multiplier

# Unlocked via upgrades:
Base: 0 clicks/sec
Upgrade 1: 1 click/sec
Upgrade 10: 10 clicks/sec
Upgrade 50: 100 clicks/sec
```

### 6.3 Currency Conversion

```python
1000 ECcoins → 1 Shell
100 Shells → 1 ECcoin
```

---

## 7. ECONOMY FORMULAS

### 7.1 Battle Rewards

```python
BASE_SHELLS = 100 * (enemy_level + rarity_bonus)

rarity_bonus:
  COM:  +0
  UNC:  +2
  RAR:  +5
  EPIC: +10
  LEG:  +20
  MYTH: +50

# Multipliers:
if has_Gremgold_in_team:
    SHELLS *= 1.15

if has_Aurumander_in_team:
    SHELLS *= 1.10

if used_Aurumander_Goldschnitt_skill:
    SHELLS *= 1.20

SHELLS *= prestige_multiplier
```

**Example**:
```python
Battle vs Level 15 Mythic Eggo:
BASE = 100 * (15 + 50) = 6,500 Shells

With Gremgold: 6,500 * 1.15 = 7,475
With Prestige Lv 10 (+100%): 7,475 * 2.0 = 14,950 Shells
```

### 7.2 Stock Market Price

```python
# Simplified random walk:
price_change = random(-5%, +5%) per hour

# Influenced by:
buy_pressure = (total_buy_orders - total_sell_orders) * 0.01
story_event_bonus = 0% to 50% (on major events)

new_price = old_price * (1 + price_change + buy_pressure + event_bonus)
```

---

## 8. PRESTIGE SYSTEM

### 8.1 Prestige Cost

```python
Prestige_cost(n) = 1,000,000 * (2 ^ n)

Prestige 1: 1,000,000 Shells
Prestige 2: 2,000,000 Shells
Prestige 3: 4,000,000 Shells
Prestige 10: 1,024,000,000 Shells
```

### 8.2 Prestige Bonuses

```python
Shell_gain_multiplier = 1.0 + (0.10 * prestige_level)
XP_gain_multiplier = 1.0 + (0.05 * prestige_level)
Click_power_multiplier = 1.0 + (0.20 * prestige_level)
Mutation_chance_bonus = prestige_level * 1%
```

**Example**:
```python
Prestige Level 10:
Shell gain: +100% (2x multiplier)
XP gain: +50% (1.5x multiplier)
Click power: +200% (3x multiplier)
Mutation chance: +10%
```

---

## 9. PVP ELO RATING

### 9.1 ELO Calculation

```python
# Standard ELO formula:
Expected_Win_Rate = 1 / (1 + 10 ^ ((Opponent_ELO - Your_ELO) / 400))

ELO_change = K * (Actual_Score - Expected_Win_Rate)

# K-factor (rating volatility):
K = 32 (for new players)
K = 24 (for established players)
K = 16 (for high-rated players)

# Actual_Score:
Win: 1.0
Loss: 0.0
```

**Example**:
```python
Your ELO: 1200
Opponent ELO: 1300

Expected_Win_Rate = 1 / (1 + 10^((1300-1200)/400))
                  = 1 / (1 + 10^0.25)
                  = 1 / (1 + 1.778)
                  = 0.36 (36% expected to win)

If you WIN:
ELO_change = 32 * (1.0 - 0.36) = 32 * 0.64 = +20.48 ≈ +20
New ELO: 1220

If you LOSE:
ELO_change = 32 * (0.0 - 0.36) = 32 * -0.36 = -11.52 ≈ -12
New ELO: 1188
```

---

## 10. STATUS EFFECT FORMULAS

### 10.1 Damage Over Time (DoT)

```python
BURN:
  Damage_per_round = 4% * target_maxHP
  ATK_debuff = -10%
  Duration = 2 rounds

BLEED:
  Damage_per_round = 5% * target_maxHP
  Stackable = Yes
  Duration = 2 rounds

POISON:
  Damage_per_round = 3% * target_maxHP
  Duration = 3 rounds
```

### 10.2 Stat Modifiers

```python
# Buff/Debuff application:
Modified_Stat = Base_Stat * (1 + buff_percent - debuff_percent)

# Example:
Base ATK = 50
ATK +25% buff: 50 * 1.25 = 62.5 ≈ 63
ATK -20% debuff: 50 * 0.80 = 40

# Both active:
50 * (1 + 0.25 - 0.20) = 50 * 1.05 = 52.5 ≈ 53
```

### 10.3 Shield/Barrier

```python
Shield_HP = shield_percent * target_maxHP

# Damage absorption:
if damage <= Shield_HP:
    Shield_HP -= damage
    HP unchanged
else:
    overflow_damage = damage - Shield_HP
    Shield_HP = 0
    HP -= overflow_damage
```

**Example**:
```python
Target: 500 maxHP, Shield = 20% = 100 HP

Incoming damage: 80
Shield absorbs all → Shield now 20 HP, HP still 500

Incoming damage: 150
Shield absorbs 100 → Shield broken, HP takes 50 damage → HP now 450
```

---

## 11. ARENA FLOOR REWARDS

```python
Floor_Shell_Reward = floor * 100

# Talisman rewards:
if floor % 10 == 0:  # Every 10 floors
    if floor <= 30:
        reward = Bronze_Talisman
    elif floor <= 60:
        reward = Silver_Talisman
    elif floor <= 90:
        reward = Gold_Talisman
    elif floor == 100:
        reward = Mythic_Talisman + Mythic_Eggo_Egg
```

**Example**:
```python
Floor 25: 2,500 Shells
Floor 30: 3,000 Shells + Bronze Talisman
Floor 50: 5,000 Shells + Silver Talisman
Floor 100: 10,000 Shells + Mythic Talisman + Mythic Eggo Egg
```

---

## 12. GUILD BONUSES

```python
Guild_Level_Bonus:
  XP_bonus = guild_level * 1%
  Shell_bonus = (guild_level / 2) * 1%
  Mutation_bonus = (guild_level / 5) * 1%
```

**Example**:
```python
Guild Level 10:
XP: +10%
Shell: +5%
Mutation: +2%
```

---

## 13. OFFLINE PROGRESS

```python
# Clicker continues offline (capped at 8 hours):
offline_time = min(time_away, 8 * 60 * 60)  # seconds

offline_clicks = auto_click_rate * offline_time

offline_ECcoins = offline_clicks * base_rate * multipliers
offline_Shells = offline_ECcoins / 1000

# On login:
player.ECcoins += offline_ECcoins
player.Shells += offline_Shells
```

**Example**:
```python
Auto-click rate: 10 clicks/sec
Offline for 10 hours (but capped at 8):

offline_clicks = 10 * (8 * 60 * 60) = 10 * 28,800 = 288,000 clicks
ECcoins = 288,000 * 1 * multipliers
→ ~288,000 ECcoins (before multipliers)
```

---

## 14. DAILY QUEST REWARDS

```python
Daily_Quest_Shell_Reward = base * (1 + prestige_bonus)

base = 100 to 500 (depends on difficulty)
prestige_bonus = prestige_level * 10%
```

---

## 15. ACHIEVEMENT POINT VALUE

```python
Achievement_Value:
  Story: 10 points each
  Collection: 5–50 points (depends on rarity)
  Battle: 1–20 points
  Breeding: 5–25 points
  Economy: 10–100 points

Total_Achievement_Score = sum(all_unlocked)

# Used for:
Leaderboards (optional)
Titles (e.g., "100 Points: Novice Trainer")
```

---

## IMPLEMENTATION TIPS

### For Developers:

1. **Use round() consistently**: All stat calculations should round to nearest integer
2. **Random ranges**: Use `random.uniform(0.85, 1.15)` for damage variance
3. **Type checking**: Store types as enums for efficient comparison
4. **Stat snapshots**: Calculate stats once at battle start, cache for duration
5. **Status effect manager**: Use priority queue for buff/debuff durations
6. **Save states**: Store only base stats, recalculate elite/buffs on load

### Testing Checklist:

- [ ] Level 1 → 15 progression matches expected stats
- [ ] Elite bonuses calculate correctly
- [ ] Damage formula outputs reasonable values (not 0, not millions)
- [ ] Type chart works bidirectionally
- [ ] DoTs tick every round
- [ ] Prestige bonuses persist across resets
- [ ] Token system doesn't allow duplication exploits
- [ ] Breeding costs scale properly with rarity

---

## END OF FORMULAS REFERENCE

**Version**: 1.0
**Last Updated**: 2025-11-17
**Status**: Complete & Ready for Implementation

Use this document alongside:
- `COMBAT_SYSTEM.md` - Full battle mechanics
- `EGGOS_COMPLETE.md` - All Eggo data
- `SYSTEMS.md` - Game systems
- `STORY.md` - Narrative

---
