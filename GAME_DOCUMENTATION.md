# EGGARIA - Complete Game Documentation

## 🎮 Game Overview

**EGGARIA** ist ein umfangreiches Monster-Sammel- und Kampfspiel im Stil von Pokemon/Clash Royale, entwickelt als vollständiges Single-Page HTML5-Spiel für Steam-Veröffentlichung.

### Kern-Features
- ✅ 46 einzigartige Eggos mit vollständigen Stats
- ✅ Rundenbasiertes Kampfsystem mit Kristallen
- ✅ Zucht-System mit Mutations-Mechanik
- ✅ 10 Regionen mit Story-Progression
- ✅ Fragment-Sammelsystem
- ✅ Clicker-Mechanik für Ressourcen
- ✅ Gacha-System
- ✅ Team-Management (3er Teams)
- ✅ Auto-Save System

---

## 📊 Alle 46 Eggos - Komplette Liste

### Rarity System
- **COM** (Common) - Budget 100, Growth 0.04
- **UNC** (Uncommon) - Budget 110, Growth 0.045
- **RAR** (Rare) - Budget 120, Growth 0.05
- **EPIC** - Budget 135, Growth 0.055
- **LEG** (Legendary) - Budget 150, Growth 0.06
- **MYTH** (Mythic) - Budget 160, Growth 0.065

### Stat Formula
```
Stat(Level) = round(Stat(1) * (1 + growth * (Level - 1)))
Elite Bonus = 0.02 * EliteLevel
Stat_Elite = round(Stat(Level) * (1 + EliteBonus))
```

### Complete Eggo List

#### Common (COM)
1. **Pobbly** 🥚
   - Type: SCHLEIM
   - Role: Balanced
   - Stats (Lv1): HP 300 / ATK 20 / DEF 20 / SPD 15 / FOK 15
   - Ability: "Schalenstoß" (Cost 3, Power 65) - 20% Chance DEF-20% für 2 Runden
   - Evolution: → Pobshow (MYTH) mit Spörm

2. **Glimmu** ⚡
   - Type: ELEKTRO
   - Role: Speedster
   - Stats (Lv1): HP 250 / ATK 20 / DEF 15 / SPD 25 / FOK 15
   - Ability: "Funkenzwick" (Cost 3, Power 60) - 25% Paralyse
   - Evolution: → Gliffer (MYTH) mit Spörm

3. **Rasier** 🪨
   - Type: GESTEIN
   - Role: Attacker
   - Stats (Lv1): HP 250 / ATK 30 / DEF 15 / SPD 15 / FOK 15
   - Ability: "Klingenschnitt" (Cost 3, Power 70) - 20% Bleed
   - Evolution: → Rasierditsch (MYTH) mit Spörm

4. **Lumifell** ✨
   - Type: NATUR
   - Role: Support
   - Stats (Lv1): HP 300 / ATK 15 / DEF 20 / SPD 15 / FOK 20
   - Ability: "Sanftes Leuchten" (Cost 3, Power 0) - Heal 25% + Remove Debuff
   - Evolution: → Lumastar (EPIC) mit Sternenstaub

5. **Randal** 🐕
   - Type: NEUTRAL
   - Role: Tank
   - Stats (Lv1): HP 400 / ATK 15 / DEF 25 / SPD 10 / FOK 10
   - Ability: "Standhaft" (Cost 3) - DEF+40% 2R + Aggro

6. **Pykitty** 🐱
   - Type: FEUER
   - Role: Speedster
   - Stats (Lv1): HP 250 / ATK 20 / DEF 15 / SPD 25 / FOK 15
   - Ability: "Flammenpirscher" (Cost 3, Power 65) - 30% Burn

7. **Krustein** 🛡️
   - Type: GESTEIN
   - Role: Tank
   - Stats (Lv1): HP 400 / ATK 15 / DEF 25 / SPD 10 / FOK 10
   - Ability: "Harte Schale" (Cost 3) - Shield 20% HP für 2R
   - Evolution: → Aegiron (RAR)

8. **CandyCat** 🍬
   - Type: NEUTRAL
   - Role: Support
   - Stats (Lv1): HP 300 / ATK 15 / DEF 20 / SPD 15 / FOK 20
   - Ability: "Zuckerschub" (Cost 3) - ATK+25% 2R

9. **Wollz** 🐑
   - Type: NATUR
   - Role: Tank
   - Stats (Lv1): HP 400 / ATK 15 / DEF 25 / SPD 10 / FOK 10
   - Ability: "Wollwall" (Cost 3) - Team -5% DMG 2R

10. **Kiesel** ⚫
    - Type: GESTEIN
    - Role: Tank
    - Stats (Lv1): HP 400 / ATK 15 / DEF 25 / SPD 10 / FOK 10
    - Ability: "Steinwurf" (Cost 3, Power 65) - 15% Stun

11. **Funki** ⚡
    - Type: ELEKTRO
    - Role: Attacker
    - Stats (Lv1): HP 250 / ATK 30 / DEF 15 / SPD 15 / FOK 15
    - Ability: "Funkenkette" (Cost 3, Power 60) - Chain 3x -20% each

12. **Tick-Tock** ⏱️
    - Type: ZEIT
    - Role: Caster
    - Stats (Lv1): HP 250 / ATK 15 / DEF 15 / SPD 15 / FOK 30
    - Ability: "Zeitsprung" (Cost 3) - Next turn first

13. **Blattling** 🍃
    - Type: NATUR
    - Role: Balanced
    - Stats (Lv1): HP 300 / ATK 20 / DEF 20 / SPD 15 / FOK 15
    - Ability: "Blattsalve" (Cost 3, Power 65) - 10% Bleed

#### Uncommon (UNC)
14. **Morfrosch** 🐸
    - Type: WASSER + NATUR
    - Role: Balanced
    - Stats (Lv1): HP 330 / ATK 22 / DEF 22 / SPD 16 / FOK 17
    - Ability: "Moorwelle" (Cost 3, Power 65) - 20% Slow

15. **Chronowurm** ⏰
    - Type: ZEIT
    - Role: Caster
    - Stats (Lv1): HP 280 / ATK 16 / DEF 16 / SPD 16 / FOK 34
    - Ability: "Zeitbiss" (Cost 3, Power 70) - 30% delay turn
    - Evolution: → Chronowl (EPIC)

16. **Aurumander** 💰
    - Type: FEUER
    - Role: Support/Loot
    - Stats (Lv1): HP 330 / ATK 16 / DEF 22 / SPD 16 / FOK 23
    - Ability: "Goldglut" (Cost 3, Power 60) - +20% Loot
    - Evolution: → Gremgold (MYTH)

17. **Nachtschleich** 🌙
    - Type: DUNKEL
    - Role: Speedster
    - Stats (Lv1): HP 280 / ATK 22 / DEF 16 / SPD 28 / FOK 16
    - Ability: "Schattenhieb" (Cost 3, Power 70) - +30% vs debuffed
    - Evolution: → Nachtwind (RAR)

18. **Magmaleim** 🌋
    - Type: FEUER + SCHLEIM
    - Role: Tank
    - Stats (Lv1): HP 440 / ATK 16 / DEF 28 / SPD 11 / FOK 11
    - Ability: "Lava-Schleier" (Cost 4, Power 60) - AoE, 20% Burn

19. **Dornling** 🌵
    - Type: NATUR + GESTEIN
    - Role: Tank
    - Stats (Lv1): HP 440 / ATK 16 / DEF 28 / SPD 11 / FOK 11
    - Ability: "Dornenrüstung" (Cost 3) - 20% reflect 2R

20. **Miwow** 😺
    - Type: HIMMEL
    - Role: Speedster
    - Stats (Lv1): HP 280 / ATK 22 / DEF 16 / SPD 28 / FOK 16
    - Ability: "Luftsprung" (Cost 3, Power 65) - 25% SPD+20%

21. **Moosherz** 🍀
    - Type: NATUR
    - Role: Support
    - Stats (Lv1): HP 330 / ATK 16 / DEF 22 / SPD 16 / FOK 23
    - Ability: "Herzheilung" (Cost 3) - Heal 30%

#### Rare (RAR)
22. **Aegiron** 🛡️
    - Type: GESTEIN
    - Role: Tank
    - Stats (Lv1): HP 480 / ATK 18 / DEF 30 / SPD 12 / FOK 12
    - Ability: "Eiserner Wall" (Cost 4) - Team DEF+20% 2R

23. **Trassy** 👻
    - Type: DUNKEL
    - Role: Caster
    - Stats (Lv1): HP 300 / ATK 18 / DEF 18 / SPD 18 / FOK 36
    - Ability: "Trash Talk" (Cost 4, Power 65) - 40% Confuse

24. **Psiphon** 🧠
    - Type: ZEIT
    - Role: Caster
    - Stats (Lv1): HP 300 / ATK 18 / DEF 18 / SPD 18 / FOK 36
    - Ability: "Gedankenriss" (Cost 4, Power 70) - 20% steal crystal

25. **Hypnofalter** 🦋
    - Type: DUNKEL + ZEIT
    - Role: Support
    - Stats (Lv1): HP 360 / ATK 18 / DEF 24 / SPD 18 / FOK 24
    - Ability: "Traumschleier" (Cost 4) - 30% Sleep

26. **Stahlflügel** 🦅
    - Type: HIMMEL + GESTEIN
    - Role: Attacker
    - Stats (Lv1): HP 300 / ATK 36 / DEF 18 / SPD 18 / FOK 18
    - Ability: "Stahlsturz" (Cost 4, Power 80) - +20% vs NATUR/SCHLEIM

27. **Nachtwind** 🌑
    - Type: DUNKEL + HIMMEL
    - Role: Speedster
    - Stats (Lv1): HP 300 / ATK 24 / DEF 18 / SPD 30 / FOK 18
    - Ability: "Finsterböe" (Cost 4, Power 75) - 30% Slow

#### Epic (EPIC)
28. **Lumastar** ⭐
    - Type: NATUR + HIMMEL
    - Role: Support
    - Stats (Lv1): HP 400 / ATK 20 / DEF 27 / SPD 20 / FOK 28
    - Ability: "Sternenbalsam" (Cost 4) - Heal all 15% + ATK+10%

29. **Prismad** 💎
    - Type: ZEIT
    - Role: Caster
    - Stats (Lv1): HP 340 / ATK 20 / DEF 20 / SPD 20 / FOK 41
    - Ability: "Spektralstrahl" (Cost 4, Power 80) - Ignore 25% DEF

30. **Chronowl** 🦉
    - Type: ZEIT + HIMMEL
    - Role: Support
    - Stats (Lv1): HP 400 / ATK 20 / DEF 27 / SPD 20 / FOK 28
    - Ability: "Zeitwächter" (Cost 4) - Team SPD+20% 2R

31. **Vortexel** 🌀
    - Type: MUTATION + ZEIT
    - Role: Caster
    - Stats (Lv1): HP 340 / ATK 20 / DEF 20 / SPD 20 / FOK 41
    - Ability: "Mutationswirbel" (Cost 5, Power 75) - AoE, 20% random debuff each

32. **Solaristo** ☀️
    - Type: FEUER + HIMMEL
    - Role: Caster
    - Stats (Lv1): HP 340 / ATK 20 / DEF 20 / SPD 20 / FOK 41
    - Ability: "Sonnenkamm" (Cost 4, Power 75) - AoE, 20% Burn

33. **Spörm** 🧬
    - Type: MUTATION
    - Role: Support
    - Stats (Lv1): HP 400 / ATK 20 / DEF 27 / SPD 20 / FOK 28
    - Ability: "Genfunke" (Cost 4) - Crit+20% FOK+20%

34. **Schattenprank** 😈
    - Type: DUNKEL
    - Role: Caster
    - Stats (Lv1): HP 340 / ATK 20 / DEF 20 / SPD 20 / FOK 41
    - Ability: "Dunkler Streich" (Cost 4, Power 75) - 20% SPD-20% FOK-20%

35. **Kristallspitz** 💎
    - Type: GESTEIN
    - Role: Tank
    - Stats (Lv1): HP 540 / ATK 20 / DEF 34 / SPD 14 / FOK 13
    - Ability: "Kristallpanzer" (Cost 4) - DEF+50% SPD-20%

#### Legendary (LEG)
36. **Dota-Chimäre 1** 🐉
    - Type: MUTATION
    - Role: Attacker
    - Stats (Lv1): HP 380 / ATK 45 / DEF 22 / SPD 22 / FOK 23
    - Ability: "Bestienkralla" (Cost 5, Power 90) - 15% extra attack

37. **Dota-Chimäre 2** 🐲
    - Type: MUTATION + DUNKEL
    - Role: Attacker
    - Stats (Lv1): HP 380 / ATK 45 / DEF 22 / SPD 22 / FOK 23
    - Ability: "Chaosbiss" (Cost 5, Power 85) - +50% vs DoT

38. **Animasku** 🎭
    - Type: DUNKEL
    - Role: Caster
    - Stats (Lv1): HP 380 / ATK 22 / DEF 22 / SPD 22 / FOK 46
    - Ability: "Maskenfluch" (Cost 5, Power 80) - 30% Stun

#### Mythic (MYTH)
39. **Pobshow** 🎭
    - Type: SCHLEIM + MUTATION
    - Role: Attacker
    - Stats (Lv1): HP 400 / ATK 48 / DEF 24 / SPD 24 / FOK 24
    - Ability: "Mutationswoge" (Cost 5, Power 85) - 30% random debuff

40. **Gliffer** ⚡
    - Type: ELEKTRO + MUTATION
    - Role: Attacker
    - Stats (Lv1): HP 400 / ATK 48 / DEF 24 / SPD 24 / FOK 24
    - Ability: "Blitzbruch" (Cost 5, Power 85) - +30% wenn verlangsamt

41. **Rasierditsch** 🗡️
    - Type: GESTEIN + MUTATION
    - Role: Attacker
    - Stats (Lv1): HP 400 / ATK 48 / DEF 24 / SPD 24 / FOK 24
    - Ability: "Albtraum-Rasur" (Cost 5, Power 90) - Crit wenn <50% HP

42. **Gremgold** 👑
    - Type: HIMMEL + GESTEIN
    - Role: Support/Loot
    - Stats (Lv1): HP 480 / ATK 24 / DEF 32 / SPD 24 / FOK 32
    - Ability: "Goldsturm" (Cost 5, Power 75) - AoE, +15% Loot

43. **Kodaxos** 📜
    - Type: ZEIT + DUNKEL
    - Role: Caster
    - Stats (Lv1): HP 400 / ATK 24 / DEF 24 / SPD 24 / FOK 48
    - Ability: "Zeitversiegelung" (Cost 6) - Only basic attack next turn

44. **Shuwatte** ☁️
    - Type: NATUR + HIMMEL
    - Role: Tank
    - Stats (Lv1): HP 640 / ATK 24 / DEF 40 / SPD 16 / FOK 16
    - Ability: "Wolkenkokon" (Cost 5) - Team -30% DMG 1R

45. **Flora** 🌺
    - Type: NATUR
    - Role: Support
    - Stats (Lv1): HP 480 / ATK 24 / DEF 32 / SPD 24 / FOK 32
    - Ability: "Seelenpfote" (Cost 5) - Heal all 20% + remove debuff

46. **Aika** 🌊
    - Type: ZEIT
    - Role: Caster
    - Stats (Lv1): HP 400 / ATK 24 / DEF 24 / SPD 24 / FOK 48
    - Ability: "Zeitklinge" (Cost 6, Power 90) - Ignore 40% DEF + crystal on kill

---

## ⚔️ Combat System - Detaillierte Mechanik

### Kampf-Ablauf

1. **Kampf-Start**
   - Beide Teams starten mit 4 Kristallen
   - Alle Eggos bei voller HP

2. **Runden-Struktur**
   - Kristall-Auffüllung: +4 Kristalle pro Runde (Max: 10)
   - Turn Order: Nach SPD-Stat sortiert (höchster SPD zuerst)
   - Aktionen werden in Reihenfolge ausgeführt

3. **Aktionen**
   - **Basic Attack**: 0 Kosten, Power 40, immer verfügbar
   - **Ability**: Kostet Kristalle, spezieller Effekt
   - AI wählt automatisch zwischen Ability (60% Chance wenn genug Kristalle) und Basic Attack

4. **Damage-Berechnung**
   ```javascript
   baseDmg = power * (attacker.ATK / 50)
   reduction = defender.DEF / (defender.DEF + 100)
   finalDmg = round(baseDmg * (1 - reduction) * randomFactor)
   randomFactor = 0.9 bis 1.1
   ```

5. **Sieg/Niederlage**
   - Sieg: Alle Gegner-Eggos bei 0 HP
   - Belohnung: 100 * Regions-Level Schalen + 10 ECcoins
   - Niederlage: Keine Belohnung

### Status-Effekte

- **Burn**: 4% max HP Schaden pro Runde, -10% ATK
- **Bleed**: 5% max HP Schaden pro Runde
- **Paralyse/Slow**: -30% SPD
- **Stun**: Aktion wird übersprungen
- **Sleep**: Aktion übersprungen, bricht bei Schaden
- **Confuse**: 50% Chance, Aktion verfehlt
- **Shield**: Absorbiert Schaden

---

## 🧬 Breeding System

### Zucht-Mechanik

1. **Kosten**: 500 Schalen pro Zuchtvorgang

2. **Parent-Auswahl**: 2 Eggos wählen

3. **Ergebnis-Wahrscheinlichkeiten**:
   - 70%: Eggo von Parent 1
   - 20%: Eggo von Parent 2
   - 10%: Special Mutation (wenn Bedingungen erfüllt)

### Mutation-Kombinationen

**Spörm + Pobbly** → **Pobshow** (15% Chance)
**Spörm + Glimmu** → **Gliffer** (15% Chance)
**Spörm + Rasier** → **Rasierditsch** (15% Chance)

### Evolution-Items
- **Sternenstaub**: Lumifell → Lumastar
- Weitere Items können hinzugefügt werden

---

## 📖 Story & Regionen

### Die 10 Regionen

1. **Tal der goldenen Eier** (Valley of Golden Eggs)
   - Startgebiet
   - Fragment #1
   - Boss: Gold-König
   - Eggos: Pobbly, Glimmu, Rasier, Randal

2. **Moosherz-Hain** (Mossheart Grove)
   - Natur/Heilung
   - Fragment #2
   - Eggos: Blattling, Dornling, Moosherz, Flora

3. **Kristallklippen** (Crystal Cliffs)
   - Stein & Reichtum
   - Fragment #3
   - Börsen-System Freischaltung
   - Eggos: Krustein, Aegiron, Kristallspitz, Gremgold

4. **Schattenmoor** (Shadow Marsh)
   - Dunkelheit & Angst
   - Fragment #4
   - Eggos: Nachtschleich, Nachtwind, Trassy, Hypnofalter

5. **Magmagrund** (Magma Ravine)
   - Feuer & Zerstörung
   - Fragment #5
   - Eggos: Magmaleim, Solaristo, Pykitty

6. **Gefrorene Küste** (Frozen Coast)
   - Eis/Wasser
   - Fragment #6
   - Ice Wall Lore
   - Eggos: Aika, Morfrosch

7. **Chrono-Insel** (Chrono Isle)
   - Zeit & Anomalien
   - Fragment #7
   - Eggos: Tick-Tock, Chronowurm, Chronowl, Prismad, Kodaxos

8. **Himmelsarchipel** (Sky Archipelago)
   - Luft & Licht
   - Fragment #8
   - Eggos: Shuwatte, Miwow, Stahlflügel, Solaristo

9. **Mutationszone** (Mutation Zone)
   - Chaos & Experimente
   - Fragment #9
   - Zucht-System Freischaltung
   - Eggos: Spörm, Pobshow, Gliffer, Rasierditsch, Vortexel

10. **Hauptstadt Eggaria** (Capital)
    - Finale
    - Fragment #10 (Das zentrale Ei!)
    - Finale Entscheidung

### Story-Kernpunkte

1. **Ice Wall**: Mysterium hinter der Antarktis
2. **Professor Aurin**: Gestrandeter Forscher, dein Guide
3. **Das Urei**: In 10 Fragmente zerbrochen
4. **Deine Ankunft**: Durch Sturm in Eggaria gestrandet
5. **Fragment-Jagd**: Sammle alle 10 Fragmente
6. **Finale Twist**: Das zentrale Ei IST das 10. Fragment
7. **Entscheidung**: Eggaria schützen oder öffnen

---

## 💰 Währungs-System

### Schalen (Shells)
- **Verdienen**:
  - Klicken: +1 pro Klick (upgradebar)
  - Passive: +0.1 * clickPower pro Sekunde
  - Kämpfe: +100 * Region-Level
  - Loot-Eggos: +15-20% Bonus

- **Ausgeben**:
  - Gacha: 100 Schalen
  - Zucht: 500 Schalen
  - Level-Up: Level * 50 Schalen

### ECcoins
- **Verdienen**:
  - Klicken: +0.1 pro Klick
  - Kämpfe: +10 pro Sieg

- **Ausgeben**:
  - Premium-Features (zukünftig)
  - Boost-Items

---

## 🎲 Gacha-System

### Rarity Drop-Rates
- Common (COM): 50%
- Uncommon (UNC): 25%
- Rare (RAR): 15%
- Epic (EPIC): 7%
- Legendary (LEG): 2.5%
- Mythic (MYTH): 0.5%

### Kosten
- Standard-Pull: 100 Schalen
- (10x-Pull könnte für 900 Schalen hinzugefügt werden)

---

## 🎮 Features & Systeme

### Implementiert ✅
- [x] Alle 46 Eggos mit vollständigen Stats
- [x] Level 1-15 System
- [x] Elite-Level System (+1 bis +10)
- [x] Vollständiges Kampfsystem
- [x] Kristall-Mechanik
- [x] Ability-System
- [x] Damage-Berechnung mit DEF
- [x] Zucht-System
- [x] Mutations-Mechanik
- [x] Gacha-System mit Raritäten
- [x] Team-Management (3er Teams)
- [x] 10 Regionen
- [x] Fragment-System
- [x] Clicker-Mechanik
- [x] Auto-Save/Load
- [x] Responsive UI
- [x] Quest-System
- [x] Eggo-Sammlung
- [x] Detaillierte Eggo-Ansicht

### Erweiterbar 🔧
- [ ] PvP-System
- [ ] Gilden/Clans
- [ ] Events
- [ ] Achievements
- [ ] Prestige-System
- [ ] Item-System (Equipment)
- [ ] Erweiterte Story-Dialoge
- [ ] Boss-Kämpfe
- [ ] Daily Rewards
- [ ] Leaderboards

---

## 🎨 Type System

### Alle Typen
1. **NEUTRAL** - Normale, physische Eggos
2. **NATUR** - Pflanzen, Wald, Erde
3. **FEUER** - Flammen, Hitze
4. **WASSER** - Wasser, Eis
5. **ELEKTRO** - Blitz, Energie
6. **GESTEIN** - Stein, Metall, Kristall
7. **DUNKEL** - Schatten, Geist, Psycho
8. **HIMMEL** - Luft, Licht, Heilig
9. **SCHLEIM** - Glibber, Flüssigkeit
10. **ZEIT** - Temporale Effekte
11. **MUTATION** - Chaos, Veränderung

### Type-Vorteile (erweiterbar)
- Stahlflügel: +20% vs NATUR/SCHLEIM
- (Weitere Type-Matchups können hinzugefügt werden)

---

## 🔧 Technische Details

### Tech Stack
- Pure HTML5
- CSS3 (Gradients, Animations, Grid, Flexbox)
- Vanilla JavaScript (ES6+)
- LocalStorage für Save-System

### Browser-Kompatibilität
- Chrome/Edge: ✅
- Firefox: ✅
- Safari: ✅
- Mobile: ✅ (Responsive Design)

### Performance
- Single File: ~60KB
- Keine externen Dependencies
- Auto-Save alle 30 Sekunden
- Optimierte Rendering-Funktionen

---

## 📝 Development Roadmap

### Phase 1: Core (✅ COMPLETED)
- [x] Alle 46 Eggos
- [x] Kampfsystem
- [x] Zucht
- [x] Story-Basis
- [x] Save/Load

### Phase 2: Balance & Polish
- [ ] Type-Advantage System
- [ ] Balance-Tweaks
- [ ] Mehr Animations
- [ ] Sound Effects
- [ ] Musik

### Phase 3: Erweiterte Features
- [ ] PvP
- [ ] Achievements
- [ ] Events
- [ ] Item-System
- [ ] Gilden

### Phase 4: Steam-Preparation
- [ ] Electron-Wrapper
- [ ] Steam-Integration
- [ ] Trading Cards
- [ ] Achievements (Steam)
- [ ] Cloud Save

---

## 🎯 Quick Start Guide

1. **Spiel öffnen**: `eggaria.html` im Browser öffnen
2. **Starter-Eggo**: Pobbly wird automatisch gegeben
3. **Klicken**: Klicke das goldene Ei für Schalen
4. **Gacha**: Kaufe Eier für 100 Schalen
5. **Team**: Wähle bis zu 3 Eggos
6. **Kämpfen**: Starte Kämpfe in der Arena
7. **Züchten**: Kombiniere 2 Eggos (500 Schalen)
8. **Regionen**: Erkunde alle 10 Gebiete
9. **Fragmente**: Sammle alle 10 für das Finale

---

## 📊 Balance-Tabelle

### Rarity Power Levels (Durchschnitt Level 15)
| Rarity | HP   | ATK | DEF | Total Budget |
|--------|------|-----|-----|--------------|
| COM    | 624  | 31  | 31  | ~100         |
| UNC    | 717  | 36  | 36  | ~110         |
| RAR    | 816  | 51  | 51  | ~120         |
| EPIC   | 956  | 60  | 60  | ~135         |
| LEG    | 1089 | 83  | 83  | ~150         |
| MYTH   | 1222 | 92  | 92  | ~160         |

---

## 🐛 Known Issues & Future Fixes

### Current Limitations
- AI ist sehr simpel (nur zufällige Zielwahl)
- Keine Type-Advantages implementiert
- Status-Effekte nur als Text, nicht mechanisch aktiv
- Keine Animationen für Abilities
- Story ist sehr minimal

### Geplante Fixes
- [ ] Intelligentere AI
- [ ] Full Type-Chart
- [ ] Status-Effects funktionsfähig machen
- [ ] Ability-Animationen
- [ ] Erweiterte Story-Dialoge

---

## 🎨 Asset-Integration

### Benötigte Assets (optional)
- Eggo-Sprites (46x PNG/SVG)
- Background-Bilder für Regionen
- UI-Icons
- Sound-Effects
- Musik-Tracks

### Aktuell
- Emoji-Icons als Platzhalter
- CSS-Gradients für Hintergründe
- SVG für Goldenes Ei

---

## 🏆 Credits & License

**Entwickelt für**: Steam-Veröffentlichung
**Engine**: Custom HTML5/JS
**Konzept**: Original EGGARIA Design
**Art Style**: Clash Royale / Pokemon inspiriert

---

## 📞 Support & Updates

Für Updates, Bug-Reports und Feature-Requests:
- GitHub Issues
- Discord Community (coming soon)
- Steam Community Hub (nach Release)

---

**Version**: 1.0.0 COMPLETE EDITION
**Release**: 2024
**Status**: READY FOR TESTING

🎮 **VIEL SPASS IN EGGARIA!** 🎮
