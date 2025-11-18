# EGGARIA - Game Design Document

![Status](https://img.shields.io/badge/status-in%20development-yellow)
![Platform](https://img.shields.io/badge/platform-Steam-blue)
![Genre](https://img.shields.io/badge/genre-Monster%20Collector%20%2B%20Clicker-green)

## 🎮 Overview

**Eggaria** is a monster-collecting, turn-based strategy game with idle/clicker mechanics, inspired by Pokemon Emerald and Clash Royale. Set in a hidden world beyond Antarctica's mysterious Ice Wall, players discover and collect 46 unique creatures called "Eggos" while unraveling the mystery of the shattered Primal Egg.

### Key Features

- **46 Unique Eggos** across 11 elemental types
- **Strategic 3v3 Turn-Based Combat** with Crystal resource system
- **Breeding & Mutation System** for rare evolutions
- **Idle Clicker Mechanics** with the Central Golden Egg
- **10 Story Regions** each with unique biomes and challenges
- **Prestige System** for endless progression
- **PvP Arena** with ranked seasons
- **Stock Market Mini-Game** (Pitcoin & Eggaria Solutions)
- **Guild System** for cooperative play
- **Fair Free-to-Play** - no pay-to-win mechanics

---

## 📁 Documentation Structure

### Core Documents

- **[COMBAT_SYSTEM.md](docs/COMBAT_SYSTEM.md)** - Complete battle mechanics, turn order, damage formulas
- **[EGGOS_COMPLETE.md](docs/EGGOS_COMPLETE.md)** - All 46 Eggos with stats, skills, and evolution chains
- **[STORY.md](docs/STORY.md)** - Full narrative, 10 regions, Ice Wall lore, and character arcs
- **[SYSTEMS.md](docs/SYSTEMS.md)** - All game systems (leveling, breeding, economy, PvP, etc.)
- **[FORMULAS.md](docs/FORMULAS.md)** - Mathematical formulas quick reference

### Data Files

- **[eggos_database.json](data/eggos_database.json)** - Structured Eggo data for implementation

---

## 🎯 Quick Start Guide (For Developers)

### 1. Game Loop

```
1. Player clicks Golden Egg → Earns ECcoins & Shells
2. Uses Shells to buy items/upgrades
3. Hatches Eggos from golden eggs
4. Builds 3-Eggo team
5. Battles through 10 story regions
6. Collects 10 Fragments
7. Makes final choice: Protect or Open Eggaria
8. Endgame: Prestige, PvP, Guild Wars, Events
```

### 2. Core Systems Priority

**Phase 1: MVP (Minimum Viable Product)**
- [ ] Battle system (3v3, crystals, turn order)
- [ ] Basic Eggos (at least 10 species)
- [ ] Clicker mechanic (Golden Egg)
- [ ] Level & XP system
- [ ] Region 1 (Valley of Golden Eggs)
- [ ] Basic shop

**Phase 2: Content**
- [ ] All 46 Eggos
- [ ] All 10 regions
- [ ] Story cutscenes
- [ ] Breeding system
- [ ] Evolution system

**Phase 3: Endgame**
- [ ] Elite progression
- [ ] Prestige system
- [ ] PvP Arena
- [ ] Guild system
- [ ] Stock market

**Phase 4: Polish**
- [ ] Events & seasons
- [ ] Achievements
- [ ] Cosmetics
- [ ] Tutorial polish
- [ ] Balance testing

### 3. Tech Stack Recommendations

**Engine**: Unity or Godot (2D or 2.5D)
**Backend**: Firebase (for cloud saves, PvP matchmaking)
**Database**: SQLite (local) + Firestore (cloud)
**Art Style**: Pixel art or stylized 2D
**Platform**: Steam (PC), mobile versions later

---

## 🧮 Core Formulas (Quick Reference)

### Stat Growth
```python
Stat(Level) = round(Stat(1) * (1 + growth * (Level - 1)))
# growth = 0.04 to 0.065 depending on rarity
```

### Damage Calculation
```python
DAMAGE = (ATK / DEF) * SKILL_POWER * TYPE_MULTIPLIER * random(0.85, 1.15)
if CRIT: DAMAGE *= 1.5
```

### Elite Bonus
```python
Stat_Elite = round(Stat(15) * (1 + 0.02 * Elite_Level))
```

See [FORMULAS.md](docs/FORMULAS.md) for complete reference.

---

## 🎨 Visual Style

- **Art Style**: Vibrant, stylized 2D (inspired by Pokemon Emerald)
- **UI**: Clean, modern (Clash Royale influence)
- **Color Palette**: Golden yellows, tropical greens, electric blues, shadow purples
- **Tone**: Whimsical yet mysterious

### Key Visual Elements

- **Golden Eggs**: Central motif, glowing, ornate
- **Eggos**: Diverse designs (cute to fierce)
- **Regions**: Each has distinct color scheme and aesthetic
- **Ice Wall**: Ethereal, shimmering, ominous

---

## 🎵 Audio Design

- **Music**: Orchestral + electronic hybrid
- **SFX**:
  - Egg hatching sounds
  - Battle impacts
  - UI clicks (satisfying)
  - Eggo cries (species-specific)
- **Ambience**: Each region has unique soundscape

---

## 📊 Progression Curve

### New Player (0-10 hours)
- Complete Regions 1-3
- Build first full team
- Learn combat, breeding, clicking

### Mid-Game (10-50 hours)
- Complete story (all 10 Fragments)
- Unlock all systems
- Start Elite progression
- First Prestige

### Late-Game (50-200 hours)
- Prestige 5+
- Arena Floor 100+
- PvP Diamond rank
- Full Eggo collection

### Endgame (200+ hours)
- Prestige 25+
- Perfect stats (Elite +10)
- All achievements
- Guild Leader
- Mythic Eggo breeding master

---

## 💰 Monetization (Fair F2P)

### Earnable In-Game
- ✅ All 46 Eggos (no paywalled creatures)
- ✅ All story content
- ✅ Breeding, Evolution, Elite, Prestige
- ✅ Cosmetics via achievements

### Premium (Gems - Optional)
- ⭐ Convenience: Hatch speed-ups, shop refreshes
- ⭐ Cosmetics: Exclusive skins/outfits (no stat advantage)
- ⭐ Battle Pass: Seasonal premium track
- ⭐ Inventory Expansion: Quality of life

### Pricing
```
100 Gems:   $0.99
500 Gems:   $4.99 (Battle Pass)
1,200 Gems: $9.99
2,500 Gems: $19.99
6,500 Gems: $49.99
```

**NO PAY-TO-WIN**: Cannot buy stronger stats or exclusive Eggos.

---

## 🌍 Story Synopsis

### The Ice Wall

Conspiracy theories speak of a massive ice wall beyond Antarctica, hiding continents. Most laugh. But Professor Aurin believed—and vanished on an expedition.

He discovered **Eggaria**, a hidden world where all life hatches from golden eggs. Creatures called **Eggos** roam diverse biomes, from tropical valleys to volcanic ravines.

### The Shattered Primal Egg

Long ago, a gigantic golden **Urei (Primal Egg)** sustained Eggaria. Greedy invaders tried to exploit it—and it **shattered into 10 Fragments**, scattering across the land.

Each Fragment altered its region, creating instability and mutated Eggos.

### Your Journey

You crash through the Ice Wall and wash up in Eggaria. The Professor tasks you:

> **"Collect all 10 Fragments. Then decide: Protect Eggaria's secrecy, or open it to the outside world."**

Travel 10 unique regions, battle Fragment Guardians, uncover dark secrets, and forge bonds with your Eggos.

**The twist?** The 10th Fragment is the Central Golden Egg you've been clicking all along.

See [STORY.md](docs/STORY.md) for full narrative.

---

## 🎭 The 46 Eggos

### Rarity Distribution

- **Common (COM)**: 15 species
- **Uncommon (UNC)**: 9 species
- **Rare (RAR)**: 6 species
- **Epic (EPIC)**: 8 species
- **Legendary (LEG)**: 2 species
- **Mythic (MYTH)**: 6 species

### Notable Eggos

**Starter Trio** (Test-based):
- **Pobbly** (Schleim) - Balanced allrounder
- **Glimmu** (Elektro) - Fast speedster
- **Lumifell** (Natur) - Support healer

**Mythic Mutations** (via Spörm):
- **Pobshow** - Mutated Pobbly (Schleim + Mutation)
- **Gliffer** - Mutated Glimmu (Elektro + Mutation)
- **Rasierditsch** - Mutated Rasier (Gestein + Mutation)

**Legendary Supporters**:
- **Flora** - Mythic Nature Healer (dog)
- **Gremgold** - Mythic Gold Farmer
- **Kodaxos** - Mythic Time Controller

See [EGGOS_COMPLETE.md](docs/EGGOS_COMPLETE.md) for all 46 with stats.

---

## 🗺️ The 10 Regions

1. **Valley of Golden Eggs** - Starter region, tutorial
2. **Mossheart Grove** - Nature, healing, corruption
3. **Crystal Cliffs** - Mining, greed, stock market
4. **Shadow Marsh** - Fear, illusions, dark Eggos
5. **Magma Ravine** - Fire, destruction, rebels
6. **Frozen Coast** - Ice Wall, connections to outside world
7. **Chrono Isle** - Time anomalies, paradoxes
8. **Sky Archipelago** - Floating islands, light, isolationists
9. **Mutation Zone** - Chaos, Spörm, Professor's guilt
10. **Capital Eggaria Finale** - 10th Fragment reveal, final choice

---

## 🎮 Combat System Highlights

### 3v3 Turn-Based Battles
- Each team shares a **Crystal pool** (starts at 4, refills +4/round)
- Turn order by **SPEED** stat
- Skills cost 0-7 Crystals

### Damage Formula
```
DAMAGE = (ATK / DEF) * POWER * TYPE * RANDOM
```

### 11 Types
NEUTRAL, NATUR, FEUER, WASSER, ELEKTRO, GESTEIN, DUNKEL, HIMMEL, SCHLEIM, ZEIT, MUTATION

### Status Effects
- **DoTs**: Burn, Bleed, Poison
- **CC**: Stun, Sleep, Confuse, Slow
- **Buffs/Debuffs**: ATK/DEF/SPD/FOKUS modifiers

See [COMBAT_SYSTEM.md](docs/COMBAT_SYSTEM.md) for full mechanics.

---

## 🛠️ Development Roadmap

### ✅ Phase 0: Pre-Production (COMPLETE)
- [x] Game Design Document
- [x] All systems documented
- [x] All 46 Eggos designed
- [x] Story written
- [x] Formulas finalized

### 🔄 Phase 1: Prototype (CURRENT)
- [ ] Battle system prototype
- [ ] 10 basic Eggos implemented
- [ ] Clicker mechanic
- [ ] Region 1 playable

### 📅 Phase 2: Alpha (Q2 2025)
- [ ] All 46 Eggos
- [ ] 5 regions
- [ ] Breeding system
- [ ] Basic PvP

### 📅 Phase 3: Beta (Q3 2025)
- [ ] All 10 regions
- [ ] Full story
- [ ] Elite & Prestige
- [ ] Guild system

### 📅 Phase 4: Polish (Q4 2025)
- [ ] Balance testing
- [ ] Events & seasons
- [ ] Steam integration
- [ ] Marketing materials

### 🚀 Phase 5: Launch (Q1 2026)
- [ ] Steam Early Access
- [ ] Community feedback
- [ ] Post-launch content

---

## 📜 License & Credits

### License
This project is currently **proprietary**. All rights reserved.

### Credits
- **Game Design**: [Your Name]
- **Documentation**: Claude (Anthropic) + [Your Name]
- **Art**: [TBD]
- **Music**: [TBD]
- **Programming**: [TBD]

### Acknowledgments
- Inspired by Pokemon Emerald (Game Freak)
- Inspired by Clash Royale (Supercell)
- Ice Wall lore inspired by internet conspiracy theories (used fictionally)

---

## 🤝 Contributing

This project is not currently open for external contributions. However, feedback is welcome:

- **Bug Reports**: [GitHub Issues](https://github.com/shir799/EGGARIA_TEST/issues)
- **Feature Requests**: [GitHub Discussions](https://github.com/shir799/EGGARIA_TEST/discussions)
- **Playtesting**: (Coming in Alpha phase)

---

## 📞 Contact

- **Developer**: [Your Name/Studio]
- **Email**: [your.email@example.com]
- **Discord**: [TBD]
- **Twitter**: [TBD]

---

## 📝 Changelog

### v1.0.0 - Game Design Document (2025-11-17)
- ✅ Complete combat system documented
- ✅ All 46 Eggos designed with stats
- ✅ Full story written (10 regions)
- ✅ All game systems documented
- ✅ Mathematical formulas finalized
- ✅ JSON database created

---

## 🎯 Vision Statement

> **"Eggaria is a love letter to classic monster collectors, evolved for modern players. We combine the strategic depth of turn-based combat with the satisfying progression of idle games, wrapped in a mysterious world where every click matters and every Eggo has a story."**

---

**Ready to enter Eggaria? The Ice Wall awaits...**

🥚🌍✨
