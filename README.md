# 🥚 EGGARIA - Complete Edition

> Ein episches Monster-Sammel- und Kampfspiel mit 46 einzigartigen Eggos, rundenbasiertem Kampfsystem und tiefgreifender Story!

![Version](https://img.shields.io/badge/version-1.0.0-gold)
![Status](https://img.shields.io/badge/status-ready-success)
![Platform](https://img.shields.io/badge/platform-HTML5-orange)

---

## 🎮 Über das Spiel

**EGGARIA** entführt dich in eine verborgene Welt hinter der mysteriösen Ice Wall der Antarktis. Sammle, züchte und kämpfe mit **46 einzigartigen Eggos** in einem Abenteuer, das Pokemon, Clash Royale und Fortnite vereint!

### ✨ Haupt-Features

- ✅ **46 Einzigartige Eggos** - Von Common bis Mythic
- ✅ **Rundenbasiertes Kampfsystem** - Mit Kristall-Mechanik
- ✅ **Zucht & Mutation** - Erschaffe seltene Mutationen
- ✅ **10 Epische Regionen** - Jede mit eigener Story
- ✅ **Fragment-System** - Sammle alle 10 Fragmente des Ureis
- ✅ **Clicker-Mechanik** - Klicke das goldene Ei!
- ✅ **Gacha-System** - Zufällige Eggo-Eggs
- ✅ **Team-Management** - Strategische 3er-Teams
- ✅ **Auto-Save** - Dein Fortschritt ist sicher

---

## 🚀 SCHNELLSTART

### Spiel starten

1. Öffne **`eggaria.html`** im Browser
2. Klicke das goldene Ei
3. Sammle Schalen
4. Öffne Eier (100 Schalen)
5. Baue dein Team
6. Starte Kämpfe!

**Keine Installation nötig - einfach spielen!**

---

## 📁 Projekt-Struktur

```
EGGARIA_TEST/
├── eggaria.html                    # 🎮 HAUPTSPIEL (alles in einer Datei!)
├── README.md                       # 📘 Diese Datei
├── GAME_DOCUMENTATION.md           # 📚 Vollständige Doku
└── KAMPFSYSTEM_DETAILLIERT.md      # ⚔️ Kampf-Mechanik
```

---

## 📊 Die 46 Eggos

### Nach Rarity

| Rarity    | Anzahl | Beispiele                     |
|-----------|--------|-------------------------------|
| Common    | 13     | Pobbly, Glimmu, Rasier       |
| Uncommon  | 8      | Morfrosch, Chronowurm        |
| Rare      | 6      | Aegiron, Hypnofalter         |
| Epic      | 8      | Lumastar, Solaristo          |
| Legendary | 3      | Dota-Chimären, Animasku      |
| Mythic    | 8      | Pobshow, Gliffer, Flora, Aika |

**Vollständige Liste**: Siehe [GAME_DOCUMENTATION.md](GAME_DOCUMENTATION.md)

---

## 🗺️ Die 10 Regionen

1. **Tal der goldenen Eier** - Startgebiet
2. **Moosherz-Hain** - Natur & Heilung
3. **Kristallklippen** - Reichtum
4. **Schattenmoor** - Dunkelheit
5. **Magmagrund** - Feuer
6. **Gefrorene Küste** - Ice Wall
7. **Chrono-Insel** - Zeit
8. **Himmelsarchipel** - Licht
9. **Mutationszone** - Chaos & Spörm
10. **Hauptstadt Eggaria** - Finale

---

## ⚔️ Kampf-System (Kurz)

- **Team**: 3 Eggos
- **Kristalle**: Start 4, +4/Runde (Max 10)
- **Turn Order**: Nach SPD-Stat
- **Damage**: `Power × (ATK/50) × (1 - DEF/(DEF+100))`

**Details**: [KAMPFSYSTEM_DETAILLIERT.md](KAMPFSYSTEM_DETAILLIERT.md)

---

## 🧬 Zucht & Mutationen

**Kosten**: 500 Schalen
**Ergebnis**: 70% Parent1, 20% Parent2, 10% Special

### Mutations-Kombinationen

- **Spörm + Pobbly** → **Pobshow** (MYTH)
- **Spörm + Glimmu** → **Gliffer** (MYTH)
- **Spörm + Rasier** → **Rasierditsch** (MYTH)

---

## 💰 Währungen

### Schalen (Primary)
- Klicken: +1
- Passiv: +0.1/sec
- Kämpfe: +100 × Region

### ECcoins (Premium)
- Klicken: +0.1
- Kämpfe: +10

---

## 🎲 Gacha Drop-Rates

- Common: 50%
- Uncommon: 25%
- Rare: 15%
- Epic: 7%
- Legendary: 2.5%
- Mythic: 0.5%

**Kosten**: 100 Schalen/Ei

---

## 🛠️ Tech-Stack

- Pure HTML5
- CSS3 (Animations, Grid, Gradients)
- Vanilla JavaScript (ES6+)
- LocalStorage (Save-System)
- **Größe**: ~60KB (Single File!)

---

## 📚 Dokumentation

1. **[GAME_DOCUMENTATION.md](GAME_DOCUMENTATION.md)**
   - Alle 46 Eggos im Detail
   - Komplette Story
   - Progression-Systeme
   - Balance-Tabellen

2. **[KAMPFSYSTEM_DETAILLIERT.md](KAMPFSYSTEM_DETAILLIERT.md)**
   - Exakte Formeln
   - AI-Logik
   - Status-Effekte
   - Beispiel-Kämpfe

---

## 🎯 Roadmap

### ✅ Phase 1: Core (COMPLETED)
- [x] Alle 46 Eggos
- [x] Kampfsystem
- [x] Zucht-System
- [x] Save/Load
- [x] UI komplett

### 🔄 Phase 2: Polish
- [ ] Type-Advantages
- [ ] Bessere AI
- [ ] Sound & Musik
- [ ] Animationen

### 📅 Phase 3: Content
- [ ] PvP
- [ ] Achievements
- [ ] Events
- [ ] Item-System

### 🚀 Phase 4: Steam
- [ ] Electron-Wrapper
- [ ] Steam-Integration
- [ ] Trading Cards
- [ ] Cloud Save

---

## 💡 Quick-Tipps

### Anfänger
1. Klicke viel fürs passive Income
2. Spare 100 Schalen für Gacha
3. Baue balanced Teams (Tank/DPS/Support)
4. Level dein Haupt-Team fokussiert

### Fortgeschritten
1. Kristall-Management im Kampf
2. Speed-Meta nutzen
3. Healer zuerst eliminieren
4. Loot-Eggos (Aurumander/Gremgold) für Farming

### Profi
1. **Speed-Blitz**: Gliffer + Nachtwind + Chronowl
2. **Tank-Stall**: Shuwatte + Aegiron + Flora
3. **Burst-Combo**: Rasierditsch + Spörm + Aika

---

## 📝 Changelog

### v1.0.0 - COMPLETE EDITION (2024-11-18)

**Implementiert**:
- ✅ Alle 46 Eggos mit Stats & Abilities
- ✅ Vollständiges Kampfsystem
- ✅ Zucht mit Mutationen
- ✅ 10 Regionen
- ✅ Fragment-System
- ✅ Gacha-System
- ✅ Team-Management
- ✅ Level 1-15 + Elite-Basis
- ✅ Auto-Save/Load
- ✅ Quest-System
- ✅ Umfassende Dokumentation

---

## 🎮 Erste-Schritte-Checkliste

- [ ] Spiel geöffnet
- [ ] Pobbly erhalten
- [ ] Erstes Klicken
- [ ] 100 Schalen gesammelt
- [ ] Erstes Gacha-Ei
- [ ] Team erstellt
- [ ] Erster Kampf
- [ ] Erstes Level-Up
- [ ] Erste Zucht
- [ ] Erstes Fragment

---

## 📞 Support

- **Bugs**: GitHub Issues
- **Feedback**: Community-Forum
- **Save-Probleme**: Check LocalStorage (F12 → Application)

---

## 🏆 Credits

**Entwickelt für**: Steam-Release
**Inspiration**: Pokemon, Clash Royale, Fortnite
**Engine**: Custom HTML5/JS

---

**Version 1.0.0 - READY TO PLAY!**

🥚 **Viel Spaß in EGGARIA!** ⚡
