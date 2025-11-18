# EGGO SYSTEM - QUICK START GUIDE

## 🚀 Get Started in 3 Steps

### Step 1: Start Local Server
```bash
cd /home/user/EGGARIA_TEST
python3 -m http.server 8000
```

### Step 2: Open Test Page
Open in your browser:
```
http://localhost:8000/test-eggo-system.html
```

### Step 3: See It Work!
The test page will automatically:
- Load the database (46 Eggos)
- Add test data (Pobbly, Glimmu, Randal)
- Show XP and leveling
- Validate all systems

---

## 📁 Important Files

### Use These:
| File | Purpose |
|------|---------|
| `collection.html` | Main collection UI |
| `test-eggo-system.html` | Automated tests + demo |
| `example-usage.html` | Interactive examples |

### Code Files:
| File | What It Does |
|------|--------------|
| `game/src/js/eggo-database.js` | Read-only database (46 species) |
| `game/src/js/player-collection.js` | Player's Eggos, team, tokens |
| `game/src/js/eggo-manager.js` | Simple API to use everything |

### Docs:
| File | Contents |
|------|----------|
| `EGGO_SYSTEM_README.md` | Full documentation |
| `TEST_OUTPUT.md` | Test results |
| `EGGO_SYSTEM_SUMMARY.md` | Build summary |

---

## 💻 Quick Code Examples

### Initialize System
```javascript
// Load and initialize
await eggoManager.initialize();
```

### Add Eggos
```javascript
// Add Eggo to collection
const pobblyId = eggoManager.addEggo('Pobbly', 1);
const glimmuId = eggoManager.addEggo('Glimmu', 3);
```

### Give XP
```javascript
// Give 100 XP to Pobbly
const levelUps = eggoManager.giveXP(pobblyId, 100);

if (levelUps.length > 0) {
    console.log('LEVEL UP!', levelUps);
}
```

### Build Team
```javascript
// Add to team (max 3)
eggoManager.addToTeam(pobblyId);
eggoManager.addToTeam(glimmuId);
```

### Battle & XP
```javascript
// Fight level 5 enemy
// Each team member gets 50 * 5 = 250 XP
const results = eggoManager.awardBattleXP(5);
```

### Release for Tokens
```javascript
// Release Eggo
const result = eggoManager.releaseEggo(pobblyId);

console.log(`Got ${result.tokensGained} tokens!`);
```

---

## 🧪 Verify Everything Works

### Option 1: Browser Test
```bash
# Open: http://localhost:8000/test-eggo-system.html
# Click the interactive test buttons
```

### Option 2: Node.js Test
```bash
node validate-system.js
# Should see: "System is READY FOR USE!"
```

---

## 📊 Test Data

The test pages start with:
- **Pobbly** (Level 1) - Common, Balanced
- **Glimmu** (Level 3) - Common, Speedster
- **Randal** (Level 1) - Common, Tank

### Test Scenario:
```
1. Give 100 XP to Pobbly
   → XP: 100/283 (35.3%)
   → No level up yet

2. Give 183 more XP
   → LEVEL UP to Level 2!
   → Stats increase (HP 300→312, ATK 20→21)
```

---

## 🎮 UI Features

Open `collection.html` for full UI:
- ✓ Eggo card grid with stats
- ✓ XP progress bars
- ✓ Team management (3 slots)
- ✓ Add/Remove buttons
- ✓ Release confirmations
- ✓ Rarity filters
- ✓ Real-time updates
- ✓ Auto-save to localStorage

---

## 📐 Key Formulas

### Stat Growth
```
Stat(Level) = round(Stat(1) * (1 + growth * (Level - 1)))

Growth by rarity:
COM: 0.04, UNC: 0.045, RAR: 0.05
EPIC: 0.055, LEG: 0.06, MYTH: 0.065
```

### XP Required
```
XP_required(level) = 100 * (level ^ 1.5)

Level 1→2: 283 XP
Level 2→3: 520 XP
Level 3→4: 1,039 XP
```

### Battle XP
```
XP per team member = 50 * enemy_level
```

### Tokens
```
Release: base_token(rarity) * (1 + level/100)
Convert: 1 Token = 500 XP
```

---

## ✅ Validation Checklist

Run these to verify:

```bash
# 1. Node validation
node validate-system.js

# 2. Open test page
# http://localhost:8000/test-eggo-system.html

# 3. Check browser console
# Should see: "✓ Eggo Manager initialized"
```

**Expected Output:**
```
✓ Eggo Database loaded: 46 species
✓ Stat calculation validation passed
✓ Player Collection initialized
✓ Eggo Manager initialized

System is READY FOR USE!
```

---

## 🐛 Troubleshooting

### Database not loading?
```bash
# Verify file exists
ls -la /home/user/EGGARIA_TEST/data/eggos_database.json

# Check permissions
chmod 644 /home/user/EGGARIA_TEST/data/eggos_database.json
```

### localStorage not saving?
- Check browser quota (5MB limit)
- Clear existing data: `localStorage.clear()`
- Try different browser

### Validation failing?
```bash
# Run diagnostics
node validate-system.js

# Check console for errors
# Look for specific test failures
```

---

## 🎯 Next Actions

### For Testing:
1. Open `test-eggo-system.html`
2. Watch automated tests run
3. Click interactive test buttons
4. Check collection, team, tokens

### For Development:
1. Include the 3 core JS files
2. Initialize eggoManager
3. Use the simple API
4. Handle events (onLevelUp, etc.)

### For UI:
1. Open `collection.html`
2. Try filters and actions
3. Test team management
4. Release Eggos for tokens

---

## 📚 Learn More

- **Full API:** `EGGO_SYSTEM_README.md`
- **Test Results:** `TEST_OUTPUT.md`
- **Build Details:** `EGGO_SYSTEM_SUMMARY.md`

---

## 🎉 You're Ready!

The Eggo system is:
- ✓ Fully built
- ✓ Tested and validated
- ✓ Production-ready
- ✓ Documented

**Start here:** `test-eggo-system.html`

**Have fun managing your Eggos!**
