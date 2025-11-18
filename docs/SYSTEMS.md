# EGGARIA - ALL GAME SYSTEMS (COMPLETE)

## TABLE OF CONTENTS

1. [Level & XP System](#1-level--xp-system)
2. [Elite Progression](#2-elite-progression)
3. [Token System](#3-token-system)
4. [Breeding System](#4-breeding-system)
5. [Evolution System](#5-evolution-system)
6. [Clicker Mechanic](#6-clicker-mechanic-central-golden-egg)
7. [Economy System](#7-economy-system)
8. [Shop System](#8-shop-system)
9. [Arena & PvP](#9-arena--pvp)
10. [Daily/Weekly Rewards](#10-dailyweekly-rewards)
11. [Prestige System](#11-prestige-system)
12. [Guilds/Orders](#12-guildsorders)
13. [Inventory & Items](#13-inventory--items)
14. [Achievements & Medals](#14-achievements--medals)
15. [Seasonal Events](#15-seasonal-events)

---

## 1. LEVEL & XP SYSTEM

### 1.1 Level Range
- **Normal Levels**: 1–15
- **Max Level**: 15 (then Elite progression begins)

### 1.2 XP Gain

**Sources of XP**:
1. **Battles**: Each battle gives XP to all Eggos that participated
   ```python
   BASE_XP = 50 * enemy_level * enemy_rarity_multiplier
   XP_per_eggo = BASE_XP / 3  # Split among 3 team members
   ```

2. **Quests**: Story/side quests award XP
   ```python
   QUEST_XP = 100 to 5000 (depends on quest tier)
   ```

3. **Tokens**: You can convert Eggo Tokens → XP
   ```python
   1 Token = 500 XP (for that specific Eggo)
   ```

4. **Training Items**: Consumable items grant XP
   ```
   Small XP Candy: +200 XP
   Medium XP Candy: +1000 XP
   Large XP Candy: +5000 XP
   ```

### 1.3 XP Requirements per Level

```python
XP_required(level) = 100 * (level ^ 1.5)

# Example:
Level 1 → 2: 100 XP
Level 2 → 3: 282 XP
Level 5 → 6: 1118 XP
Level 10 → 11: 3162 XP
Level 14 → 15: 5196 XP

# Total XP to reach Level 15: ~25,000 XP
```

### 1.4 Stat Growth on Level Up

**Formula** (from main document):
```python
Stat(Level) = round(Stat(1) * (1 + growth * (Level - 1)))

# Growth by rarity:
COM:  0.04  (4% per level)
UNC:  0.045
RAR:  0.05
EPIC: 0.055
LEG:  0.06
MYTH: 0.065
```

**Example**:
```
Pobbly (COM) - ATK at Level 1: 20
Level 15: 20 * (1 + 0.04 * 14) = 20 * 1.56 = 31.2 ≈ 31
```

---

## 2. ELITE PROGRESSION

### 2.1 Unlocking Elite Levels

- **Requirement**: Eggo must be **Level 15**
- **Elite Range**: +1 to +10
- **How**: Use special items called **Talismans** (or Alchemie system)

### 2.2 Elite Bonus Formula

```python
Elite_Bonus = 0.02 * Elite_Level  # 2% per Elite level

Stat_Elite = round(Stat(15) * (1 + Elite_Bonus))
```

**Example**:
```
Gliffer Level 15: ATK = 92

Elite +1: 92 * 1.02 = 93.84 ≈ 94
Elite +5: 92 * 1.10 = 101.2 ≈ 101
Elite +10: 92 * 1.20 = 110.4 ≈ 110
```

### 2.3 Elite Items

**Talismans** (consumable):
- **Bronze Talisman**: +1 Elite Level (Common drop)
- **Silver Talisman**: +2 Elite Levels (Rare drop)
- **Gold Talisman**: +5 Elite Levels (Very Rare)
- **Mythic Talisman**: +10 Elite Levels (Endgame)

**Acquisition**:
- Boss battles
- Arena rewards
- Shop (expensive)
- Events

---

## 3. TOKEN SYSTEM

### 3.1 What are Tokens?

**Tokens** are **Eggo-specific currency**.
- Each Eggo species has its own token (e.g., "Pobbly Token", "Gliffer Token")
- Obtained by **releasing duplicate Eggos**

### 3.2 Earning Tokens

**Method 1: Release Eggos**
```python
# When you release (delete) an Eggo:
Token_gain = base_token(rarity) * (1 + level_bonus)

base_token(COM) = 1
base_token(UNC) = 2
base_token(RAR) = 5
base_token(EPIC) = 10
base_token(LEG) = 20
base_token(MYTH) = 50

level_bonus = level / 100  # 1% per level

# Example:
Release Level 15 Pobbly (COM):
Tokens = 1 * (1 + 15/100) = 1.15 ≈ 1 Token

Release Level 15 Gliffer (MYTH):
Tokens = 50 * 1.15 = 57.5 ≈ 58 Tokens
```

**Method 2: Battle Rewards**
- Rarely drop from battles (1–5 tokens)

**Method 3: Shop**
- Can buy with Shells (expensive)

### 3.3 Using Tokens

**Option 1: Convert to XP**
```python
1 Token = 500 XP (for that specific Eggo)

# Example:
You have 10 Pobbly Tokens
→ Can give 5000 XP to your Pobbly
```

**Option 2: Use for Breeding**
```python
Breeding requires tokens of both parent Eggos
(See Breeding System below)
```

**Option 3: Shop Purchases**
- Some items require tokens instead of Shells
- Evolution items
- Cosmetics

### 3.4 Token Storage

- Stored per species in your inventory
- **No limit** on how many you can hold
- Visible in Eggo Encyclopedia

---

## 4. BREEDING SYSTEM

### 4.1 Unlocking Breeding

**When**: After reaching **Mutation Zone** (Region 9) in story
**Where**: Breeding District in Capital Eggaria

### 4.2 Breeding Requirements

To breed 2 Eggos:
1. **Both Eggos must be Level 10+**
2. **Consume Tokens**:
   ```python
   Token_cost_parent_1 = 10 tokens
   Token_cost_parent_2 = 10 tokens
   # Total: 20 tokens (combined)
   ```
3. **Consume Shells**:
   ```python
   Shell_cost = 5000 * (rarity_1 + rarity_2)
   # Rarity values:
   COM = 1, UNC = 2, RAR = 3, EPIC = 4, LEG = 5, MYTH = 6
   ```

**Example**:
```
Breed Pobbly (COM) + Glimmu (COM):
Tokens: 10 Pobbly + 10 Glimmu
Shells: 5000 * (1 + 1) = 10,000 Shells
```

### 4.3 Breeding Timer

```python
Hatch_Time = 30 minutes (real time)

# Can speed up with:
- Premium Currency (1 gem per minute remaining)
- Speed-Up Items ("Hatch Booster")
```

### 4.4 Breeding Outcomes

**Standard Breeding** (No Spörm):
```python
50% chance: Offspring is Parent 1 species
50% chance: Offspring is Parent 2 species
```

**With Spörm** (Mutation Breeding):
```python
If one parent is Spörm:
  Base 10% chance for MUTATION
  (Pobbly → Pobshow, Glimmu → Gliffer, Rasier → Rasierditsch)

Mutation chance increases with:
  +5% if Spörm is Level 15
  +5% if Spörm is Elite +5
  +10% if both parents are Elite +5

Max Mutation Chance: 30%
```

**Inherited Stats**:
```python
Offspring stats = average of parents' base stats (L1) * random(0.9, 1.1)
```

**Inherited Skills**:
- Offspring has standard skill for its species
- **Rare**: Can inherit a second skill from parent (5% chance)

---

## 5. EVOLUTION SYSTEM

### 5.1 Evolution Types

**Type 1: Natural Evolution** (Level-based)
```
Examples:
Krustein (Level 20) → Aegiron
Chronowurm (Level 25) → Chronowl
```

**Note**: Since max normal level is 15, natural evolutions require **Elite Levels**.
```
Krustein Elite +5 (effective Level 20) → Aegiron
```

**Type 2: Item Evolution**
```
Examples:
Lumifell + Sternenstaub → Lumastar
Aurumander + Golden Crown → Gremgold
```

**Type 3: Mutation Evolution** (via Spörm breeding)
```
Examples:
Pobbly + Spörm (10% chance) → Pobshow
Glimmu + Spörm → Gliffer
Rasier + Spörm → Rasierditsch
```

**Type 4: Event/Cosmetic**
```
Pykitty ↔ CandyCat (event item, reversible)
```

### 5.2 Evolution Items

**Where to get**:
- Story quest rewards
- Boss drops
- Shop (expensive)
- Events

**Examples**:
- **Sternenstaub** (Stardust): Lumifell → Lumastar
- **Golden Crown**: Aurumander → Gremgold
- **Mutation Serum**: Increases mutation chance in breeding
- **Spörm Egg**: Hatches Spörm (very rare drop)

### 5.3 Evolution Mechanics

**When you evolve**:
1. Eggo's **species changes**
2. **Stats recalculate** (new base stats for new species)
3. **Level resets to 1** (keeps XP as overflow)
   ```python
   # Example:
   Lumifell Level 15 (25,000 XP) evolves to Lumastar
   Lumastar starts at Level 1, but with 25,000 XP banked
   → Immediately levels up to ~Level 12
   ```
4. **Skills change** to evolved form's skills
5. **Elite levels RESET** (controversial - can be toggled in settings)

---

## 6. CLICKER MECHANIC (CENTRAL GOLDEN EGG)

### 6.1 The Central Golden Egg

**Location**: Center of Capital Eggaria (hub area)

**Purpose**:
- Idle/clicker mechanic
- Generates **ECcoins** and **Shells**
- **TWIST**: It's the 10th Fragment (revealed in finale)

### 6.2 Clicking

**Manual Click**:
```python
Click_reward = base_rate * click_multiplier

base_rate = 1 ECcoin per click
click_multiplier = 1.0 + (upgrades + team_bonuses)
```

**Auto-Click** (Passive):
```python
Auto_click_rate = clicks_per_second * base_rate * auto_multiplier

# Unlocked via upgrades
Base: 0 clicks/sec
Upgrade 1: 1 click/sec
Upgrade 10: 10 clicks/sec
Upgrade 50: 100 clicks/sec
```

### 6.3 ECcoins (Egg Coins)

**What are ECcoins?**
- Premium-like currency (but earned in-game)
- Used for:
  - Speeding up breeding
  - Buying rare items
  - Unlocking cosmetics
  - Prestige upgrades

**Conversion**:
```python
1000 ECcoins = 1 Shell (convertible)
100 Shells = 1 ECcoin (convertible)
```

### 6.4 Click Upgrades

**Purchased with Shells or ECcoins**:

| Upgrade | Cost | Effect |
|---------|------|--------|
| Auto-Click +1 | 1,000 Shells | +1 click/sec |
| Click Power +10% | 5,000 Shells | +10% per click |
| Team Bonus | 10,000 Shells | +1% per Eggo in collection |
| Golden Aura | 50,000 Shells | 2x all click rewards |

**Prestige Upgrades** (see Prestige System):
- Permanent multipliers
- Unlock after first Prestige

---

## 7. ECONOMY SYSTEM

### 7.1 Currencies

**1. Shells**
- Main currency
- Earned from:
  - Battles
  - Clicking
  - Quests
  - Selling items
- Used for:
  - Buying items
  - Upgrading
  - Breeding

**2. ECcoins (Egg Coins)**
- Premium-ish currency (earnable)
- From clicking, events, achievements
- Used for:
  - Rare items
  - Speed-ups
  - Cosmetics

**3. Pitcoin (Cryptocurrency parody)**
- Volatile currency (stock market)
- Earned from:
  - Stock market mini-game
  - Special events
- Used for:
  - High-risk investments
  - Exclusive items

**4. Gems (Premium Currency)**
- Real money OR rare events
- Used for:
  - Instant hatch
  - Premium cosmetics
  - Gacha (loot boxes)

### 7.2 Stock Market (Pitcoin & Eggaria Solutions)

**Unlocked**: Region 3 (Crystal Cliffs)

**How it works**:
- Two stocks: **Pitcoin** and **Eggaria Solutions**
- Prices fluctuate based on:
  - Real-time algorithm (random walk with trends)
  - Player actions (buy/sell affect price slightly)
  - Story events (e.g., Fragment collected → stock jumps)

**Trading**:
```python
Buy_cost = current_price * amount
Sell_gain = current_price * amount * (1 - fee)

fee = 5% (transaction fee)
```

**Example**:
```
Pitcoin price: 100 Shells each
You buy 10 Pitcoin → Cost: 1,000 Shells

Price rises to 150 Shells
You sell 10 Pitcoin → Gain: 1,500 * 0.95 = 1,425 Shells
Profit: 425 Shells
```

**Risk**: Prices can crash (lose Shells)

### 7.3 Loot/Bonus Multipliers

**Gremgold Passive**: +15% Shells from all battles
**Aurumander Skill**: +20% if enemy defeated with "Goldglut"
**Prestige Bonuses**: Up to +500% permanent Shell gain

**Stack Example**:
```
Base battle reward: 100 Shells
Gremgold in team: +15% → 115 Shells
Prestige Lv 10: +100% → 230 Shells
Defeated with Goldglut: +20% → 276 Shells
```

---

## 8. SHOP SYSTEM

### 8.1 Shop Types

**1. General Shop**
- Items, consumables, evolution items
- Currency: Shells

**2. Black Market**
- Rare/illegal items (Mutation Serum, etc.)
- Currency: Shells + Tokens
- Unlocked: After Shadow Marsh

**3. Event Shop**
- Seasonal items, cosmetics
- Currency: Event Tokens

**4. Premium Shop**
- Cosmetics, convenience items
- Currency: Gems (real money)

### 8.2 Item Categories

**Consumables**:
- XP Candies
- Hatch Boosters
- Revives
- Stat Boosters (temporary)

**Evolution Items**:
- Sternenstaub
- Golden Crown
- Mutation Serum
- Elemental Stones

**Battle Items** (usable in battle):
- Potions (heal 50% HP)
- Revive (bring back fainted Eggo)
- ATK/DEF Buff items

**Cosmetics**:
- Eggo skins
- Trainer outfits
- Base decorations

**Talismans** (Elite upgrades):
- Bronze/Silver/Gold/Mythic Talismans

### 8.3 Shop Refresh

- **Daily Refresh**: 00:00 UTC
- **Manual Refresh**: 50 Gems (3 times/day)
- **Featured Items**: Rotate weekly

---

## 9. ARENA & PvP

### 9.1 PvE Arena

**Unlocked**: After Region 1 (Valley of Golden Eggs)

**Structure**:
- Fight waves of AI trainers
- Increasing difficulty
- Floors 1–100

**Rewards**:
```python
Floor_reward = floor * 100 Shells + (floor / 10) * Talisman

Every 10 floors: Boss battle → Guaranteed evolution item
Floor 100: Mythic Eggo egg or Mythic Talisman
```

**Leaderboard**:
- Highest floor reached
- Monthly reset

### 9.2 PvP Arena

**Unlocked**: After Region 5 (Magma Ravine)

**Modes**:

**1. Ranked PvP**
- 3v3 battles vs other players (async)
- ELO-based matchmaking
- Seasons (monthly)
- Rewards: Rank-based (Bronze → Silver → Gold → Platinum → Diamond → Master)

**2. Casual PvP**
- No rank changes
- Practice battles
- Lower rewards

**3. Guild Wars**
- Team-based PvP
- Weekly tournaments

**Rewards**:
```
Bronze: 500 Shells + 5 Tokens
Silver: 1,000 Shells + 10 Tokens
Gold: 2,500 Shells + 25 Tokens + Bronze Talisman
Platinum: 5,000 Shells + 50 Tokens + Silver Talisman
Diamond: 10,000 Shells + 100 Tokens + Gold Talisman
Master: 25,000 Shells + 250 Tokens + Mythic Talisman + Exclusive Cosmetic
```

### 9.3 Battle Pass

**Seasonal Battle Pass** (optional purchase):
- Free track: Basic rewards
- Premium track: Enhanced rewards + exclusive cosmetics
- Progress by playing PvP, PvE, breeding, clicking

**Tiers**: 50 levels
**Premium Cost**: 500 Gems (~$5 USD)

---

## 10. DAILY/WEEKLY REWARDS

### 10.1 Daily Login

**Streak Rewards**:
```
Day 1: 100 Shells
Day 2: 200 Shells
Day 3: 5 Tokens (random Eggo)
Day 4: 500 Shells
Day 5: 10 Tokens + 1 Hatch Booster
Day 6: 1000 Shells
Day 7: Bronze Talisman + 2000 Shells

Week 2+: Repeat with +50% bonuses
```

### 10.2 Daily Quests

**Examples**:
- "Win 3 battles" → 200 Shells
- "Hatch 1 Eggo" → 100 Shells + 1 Token
- "Click Golden Egg 100 times" → 500 ECcoins

**Rewards**:
- Shells
- Tokens
- XP Candies

### 10.3 Weekly Quests

**Examples**:
- "Complete 10 story battles" → 2,000 Shells
- "Breed 3 Eggos" → 1 Gold Talisman
- "Reach Arena Floor 50" → 5,000 Shells + Rare Eggo Egg

**Rewards**:
- Higher-tier items
- Evolution items
- Talismans

---

## 11. PRESTIGE SYSTEM

### 11.1 What is Prestige?

**Unlocked**: After completing story (all 10 Fragments)

**Concept**:
- "Restart" your account with **permanent bonuses**
- Keep: Eggos, Story Progress, Achievements
- Reset: Shells, Levels (optional), some upgrades

### 11.2 Prestige Levels

**How to Prestige**:
1. Collect **1,000,000 Shells** (first prestige)
2. Click "Prestige" button at Fragment Altar

**Cost increases**:
```python
Prestige_cost(n) = 1,000,000 * (2 ^ n)

Prestige 1: 1,000,000 Shells
Prestige 2: 2,000,000 Shells
Prestige 3: 4,000,000 Shells
Prestige 10: 1,024,000,000 Shells (requires serious grind or stock market)
```

### 11.3 Prestige Bonuses

**Permanent Multipliers**:
```python
Shell_gain: +10% per Prestige level
XP_gain: +5% per Prestige level
Click_power: +20% per Prestige level
Breeding_mutation_chance: +1% per Prestige level
```

**Unlock Tiers**:
```
Prestige 1: +10% Shell gain
Prestige 5: Unlock "Infinite Arena" mode
Prestige 10: Unlock "Custom Eggo Skins"
Prestige 25: Unlock "Mythic Breeding Guarantee"
Prestige 50: Unlock "True Ending" cutscene
```

---

## 12. GUILDS/ORDERS

### 12.1 Unlocking Guilds

**When**: After Region 6 (Frozen Coast)

**How**: Pay 10,000 Shells to found OR join existing guild

### 12.2 Guild Features

**1. Guild Hall**:
- Shared space for members
- Upgradeable (cosmetic + bonuses)

**2. Guild Quests**:
- Weekly team goals
- "Collect 1,000,000 Shells as a guild"
- Rewards: Guild currency + personal rewards

**3. Guild Wars**:
- PvP tournaments vs other guilds
- Weekly/Monthly

**4. Guild Bonuses**:
```
Level 1 Guild: +5% XP for all members
Level 5 Guild: +10% XP, +5% Shell gain
Level 10 Guild: +15% XP, +10% Shell, +5% breeding mutation
```

### 12.3 Guild Ranks

- **Leader**: Full control
- **Officer**: Can invite, kick, manage
- **Member**: Basic privileges
- **Recruit**: Limited privileges

---

## 13. INVENTORY & ITEMS

### 13.1 Inventory Limits

**Default**: 100 item slots
**Expandable**: +50 slots for 100 Gems (max 500 slots)

### 13.2 Item Types

**Consumables**:
- Stack up to 999
- XP Candies, Potions, Revives, etc.

**Evolution Items**:
- Stack up to 99
- Sternenstaub, Talismans, etc.

**Cosmetics**:
- No stack, no limit
- Skins, outfits, decorations

**Tokens**:
- Infinite stack (not counted in inventory)

### 13.3 Item Acquisition

**Sources**:
- Battle drops
- Quest rewards
- Shop purchases
- Events
- Daily login
- Achievements

---

## 14. ACHIEVEMENTS & MEDALS

### 14.1 Achievement Categories

**1. Story**:
- "Complete Region 1"
- "Collect all 10 Fragments"
- "Make Final Choice"

**2. Collection**:
- "Hatch 10 different Eggos"
- "Own all 46 Eggos"
- "Obtain a Mythic Eggo"

**3. Battle**:
- "Win 100 battles"
- "Reach Arena Floor 50"
- "Win 10 PvP matches"

**4. Breeding**:
- "Breed your first Eggo"
- "Create a Mutation Eggo"
- "Breed 100 Eggos"

**5. Economy**:
- "Earn 1,000,000 Shells"
- "Click Golden Egg 10,000 times"
- "Make 100,000 profit in stock market"

**6. Social**:
- "Join a Guild"
- "Help a friend hatch an Eggo"

### 14.2 Rewards

**Per Achievement**:
- Shells (100–10,000)
- Tokens (1–50)
- Cosmetics (rare achievements)
- Titles (display under username)

**Example**:
```
Achievement: "Eggo Master" (Own all 46 Eggos)
Reward: 50,000 Shells + Exclusive Title + Golden Crown item
```

---

## 15. SEASONAL EVENTS

### 15.1 Event Types

**1. Holiday Events**:
- Halloween: "Shadow Eggos" (Dark type bonus)
- Christmas: "Frostfell Eggos" (Ice type bonus)
- Easter: "Golden Egg Hunt" (extra clicker rewards)

**2. Limited-Time Mutations**:
- Special breeding combinations available
- Exclusive cosmetic Eggos

**3. Competitive Events**:
- "Arena Rush" (climb floors for leaderboard)
- "Breeding Frenzy" (most breeds in 1 week)

**4. Story Events**:
- New side-story regions
- Lore expansions

### 15.2 Event Currency

**Event Tokens** (separate from Eggo Tokens):
- Earned during event
- Spent in Event Shop
- Expire after event ends (warning given)

### 15.3 Event Rewards

- Exclusive Eggos
- Cosmetics (skins, outfits)
- Talismans
- High amounts of Shells/ECcoins

---

## SYSTEM INTEGRATION SUMMARY

### How Systems Connect:

```
CLICKER → Shells/ECcoins
  ↓
Shells → Shop → Items → Evolution/Upgrades
  ↓
Battles → XP + Shells → Level Up
  ↓
Level 15 → Elite (Talismans) OR Evolution
  ↓
Release Duplicates → Tokens → Breeding OR XP
  ↓
Breeding → New Eggos (+ Mutations)
  ↓
Collect All → Achievements → Rewards
  ↓
Prestige → Permanent Bonuses → Faster Progress
  ↓
PvP/Arena → Competitive Rewards → Stronger Eggos
  ↓
Guilds → Social Bonuses → Team Events
```

---

## MONETIZATION (Optional - for Steam)

### 15.4 Fair Free-to-Play Model

**Earnable In-Game**:
- All Eggos (no paywalled Eggos)
- All story content
- Breeding, Evolution, Elite, Prestige
- Cosmetics via achievements

**Premium (Gems)**:
- **Convenience**: Hatch speed-ups, shop refreshes
- **Cosmetics**: Exclusive skins/outfits (no stat advantage)
- **Battle Pass**: Seasonal premium track
- **Inventory Expansion**: Quality of life

**NO PAY-TO-WIN**:
- Cannot buy stronger Eggos
- Cannot buy stats
- PvP matchmaking balanced (ELO-based)

**Gem Packs**:
```
100 Gems: $0.99
500 Gems: $4.99 (Battle Pass price)
1,200 Gems: $9.99 (20% bonus)
2,500 Gems: $19.99 (25% bonus)
6,500 Gems: $49.99 (30% bonus)
```

---

## ENDGAME LOOP

### What to do after Story?

1. **Prestige**: Reset for permanent bonuses
2. **PvP**: Climb ranked ladder
3. **Arena**: Reach Floor 100+
4. **Collection**: Own all 46 Eggos + all Mutations
5. **Perfect Team**: Elite +10 on all 3 mains
6. **Stock Market**: Make 10,000,000 Shells
7. **Guilds**: Build strongest guild
8. **Events**: Limited-time content
9. **Achievements**: 100% completion
10. **Lore**: Discover secret endings

---

## PROGRESSION MILESTONES

### New Player (0–10 hours):
- Complete Regions 1–3
- Build first full team
- Learn combat, breeding, clicking

### Mid-Game (10–50 hours):
- Complete story (all 10 Fragments)
- Unlock all systems
- Start Elite progression
- First Prestige

### Late-Game (50–200 hours):
- Prestige 5+
- Arena Floor 100+
- PvP Diamond rank
- Full Eggo collection

### Endgame (200+ hours):
- Prestige 25+
- Perfect stats (Elite +10)
- All achievements
- Guild Leader
- Mythic Eggo breeding master

---

## TUTORIAL FLOW

### First 30 Minutes:

1. **Intro Cutscene**: Ice Wall crash
2. **Meet Professor**: Wake up on beach
3. **Personality Test**: Answer 3 questions
4. **First Eggo**: Hatches based on answers
5. **First Battle**: Tutorial (Crystal system, turn order)
6. **Clicker Intro**: Click Golden Egg 10 times
7. **Shop Tutorial**: Buy 1 item
8. **Quest System**: Complete first quest
9. **Region 1 Boss**: Defeat Gold King
10. **Fragment #1**: Cutscene, story hook established

**After Tutorial**:
- All systems unlocked progressively
- Clear markers for next steps
- Optional help tooltips

---

## QUALITY OF LIFE FEATURES

1. **Auto-Battle**: Unlocked after Region 2
2. **Team Presets**: Save 5 team configurations
3. **Batch Breeding**: Breed 5 Eggos at once (premium)
4. **Cloud Save**: Cross-platform progress
5. **Offline Progress**: Clicker/breeding continues (capped at 8 hours)
6. **Speed Settings**: 1x, 2x, 4x battle speed
7. **Skip Animations**: Toggle for faster gameplay
8. **Multi-Select**: Release multiple Eggos at once

---

## ACCESSIBILITY FEATURES

1. **Colorblind Modes**: Type indicators use shapes + colors
2. **Font Scaling**: Adjustable UI text size
3. **Subtitles**: All story dialogue
4. **One-Handed Mode**: Rearrange UI for mobile
5. **Sound Cues**: Audio indicators for important events
6. **Tutorial Replay**: Re-watch tutorials anytime

---

## END OF SYSTEMS DOCUMENTATION

**Version**: 1.0
**Last Updated**: 2025-11-17
**Status**: Complete System Framework

**Files**:
- `COMBAT_SYSTEM.md` - Battle mechanics
- `EGGOS_COMPLETE.md` - All 46 Eggos
- `STORY.md` - Complete narrative
- `SYSTEMS.md` - This file

**Next Steps**:
1. Implement core battle engine
2. Build clicker mechanic
3. Create breeding system
4. Design UI/UX
5. Art pipeline (46 Eggos + regions)
6. Sound design
7. Balance testing
8. Steam integration

---
