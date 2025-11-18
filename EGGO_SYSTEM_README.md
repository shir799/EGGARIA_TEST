# EGGO DATA MANAGEMENT SYSTEM

Complete implementation of the Eggo collection, leveling, and token system for Eggaria.

## System Architecture

### 1. **EggoDatabase** (`eggo-database.js`)
Read-only database manager for all 46 Eggo species.

**Features:**
- Efficient lookup by ID or name using Map structures
- Dynamic stat calculation based on level and rarity
- Stat formula: `Stat(Level) = round(Stat(1) * (1 + growth * (Level - 1)))`
- Growth rates by rarity:
  - COM: 0.04
  - UNC: 0.045
  - RAR: 0.05
  - EPIC: 0.055
  - LEG: 0.06
  - MYTH: 0.065
- Token calculation for releases
- Built-in validation against level 15 reference data

**API:**
```javascript
const database = new EggoDatabase(databaseJson);

// Get Eggo by ID or name
const eggo = database.getEggoById(1);
const glimmu = database.getEggoByName('Glimmu');

// Calculate stats at specific level
const stats = database.calculateStatsAtLevel(1, 10); // Pobbly at level 10

// Calculate release tokens
const tokens = database.calculateReleaseTokens(1, 5); // Pobbly at level 5
```

---

### 2. **PlayerEggo & PlayerCollection** (`player-collection.js`)

**PlayerEggo Class:**
Represents a single owned Eggo with individual stats, level, and XP.

**Properties:**
- `uniqueId`: Unique identifier for this specific Eggo
- `speciesId`: Reference to species in database
- `level`: Current level (1-100)
- `xp`: Current XP
- `currentStats`: Calculated stats object

**XP & Leveling:**
- Formula: `XP_required(level) = 100 * (level ^ 1.5)`
- Auto level-up when XP threshold reached
- Stats recalculated automatically on level up
- Returns array of level-up events

**Example XP Requirements:**
```
Level 1 → 2: 100 XP
Level 2 → 3: 283 XP
Level 3 → 4: 520 XP
Level 4 → 5: 795 XP
Level 5 → 6: 1,100 XP
```

**PlayerCollection Class:**
Manages entire player inventory, team, and tokens.

**Features:**
- Inventory management (max 100 Eggos)
- Team composition (max 3 active Eggos)
- Token storage per species
- Battle XP distribution
- Token to XP conversion (1 token = 500 XP)
- localStorage persistence

**API:**
```javascript
const collection = new PlayerCollection(database);

// Add Eggo to inventory
const eggo = new PlayerEggo(1, 1); // Pobbly level 1
collection.addEggo(eggo);

// Level up system
const levelUps = eggo.gainXP(100, database);
// Returns: [{ level: 2, newStats: {...} }] if leveled up

// Team management
collection.addToTeam(eggo.uniqueId);
collection.removeFromTeam(eggo.uniqueId);

// Release for tokens
const result = collection.releaseEggo(eggo.uniqueId);
// Returns: { speciesName, tokensGained, totalTokens }

// Battle XP (50 * enemy_level to all team members)
const results = collection.awardBattleXP(5); // Enemy level 5

// Save/load
collection.saveToStorage();
collection.loadFromStorage();
```

---

### 3. **EggoManager** (`eggo-manager.js`)
High-level API combining database and collection with UI callbacks.

**Features:**
- Simplified API for common operations
- Event system for UI updates
- Automatic saving after changes
- Centralized error handling

**API:**
```javascript
// Initialize
await eggoManager.initialize();

// Add Eggos
eggoManager.addEggo('Pobbly', 1);
eggoManager.addEggo('Glimmu', 3);

// Give XP
eggoManager.giveXP(uniqueId, 100);

// Battle rewards
eggoManager.awardBattleXP(enemyLevel);

// Team management
eggoManager.addToTeam(uniqueId);
eggoManager.removeFromTeam(uniqueId);

// Release
eggoManager.releaseEggo(uniqueId);

// UI callbacks
eggoManager.on('onCollectionUpdate', (collection) => {
  // Update UI
});

eggoManager.on('onLevelUp', ({ eggo, levelUps }) => {
  // Show level up notification
});
```

---

## File Structure

```
/home/user/EGGARIA_TEST/
├── data/
│   └── eggos_database.json          # 46 Eggo species data
├── game/
│   └── src/
│       ├── js/
│       │   ├── eggo-database.js     # Database manager
│       │   ├── player-collection.js # Collection & Eggo classes
│       │   └── eggo-manager.js      # Main API
│       └── css/
│           └── collection.css       # UI styles
├── collection.html                  # Main collection UI
├── test-eggo-system.html           # Test page with demo data
└── EGGO_SYSTEM_README.md           # This file
```

---

## Formulas Reference

### Stat Calculation
```javascript
Stat(Level) = round(Stat(1) * (1 + growth * (Level - 1)))
```

**Example: Pobbly HP at Level 2**
- Base HP (L1): 300
- Growth (COM): 0.04
- HP(2) = round(300 * (1 + 0.04 * (2 - 1)))
- HP(2) = round(300 * 1.04) = 312

### XP Required
```javascript
XP_required(level) = 100 * (level ^ 1.5)
```

### Battle XP Gain
```javascript
XP_gained = 50 * enemy_level
```

### Token Calculation
```javascript
Tokens = base_token(rarity) * (1 + level/100)
```

**Base Tokens by Rarity:**
- COM: 10
- UNC: 25
- RAR: 50
- EPIC: 100
- LEG: 200
- MYTH: 300

**Example: Release Common Lv5**
- Tokens = 10 * (1 + 5/100) = 10.5 → 11 tokens

### Token to XP Conversion
```javascript
XP = tokens * 500
```

---

## Usage Examples

### Example 1: Basic Setup
```javascript
// Initialize system
await eggoManager.initialize();

// Add starter Eggos
eggoManager.addEggo('Pobbly', 1);
eggoManager.addEggo('Glimmu', 1);
eggoManager.addEggo('Randal', 1);

// Build team
const inventory = eggoManager.getInventory();
inventory.forEach(eggo => {
  eggoManager.addToTeam(eggo.uniqueId);
});
```

### Example 2: Battle & Leveling
```javascript
// Fight level 5 enemy
const results = eggoManager.awardBattleXP(5);

// Check results
results.forEach(result => {
  console.log(`${result.eggo.getSpeciesData().name} gained ${result.xpGained} XP`);

  if (result.levelUps.length > 0) {
    result.levelUps.forEach(lu => {
      console.log(`Leveled up to ${lu.level}!`);
      console.log('New stats:', lu.newStats);
    });
  }
});
```

### Example 3: Release & Token System
```javascript
// Catch multiple Pobbly for tokens
const pobbly1 = eggoManager.addEggo('Pobbly', 1);
const pobbly2 = eggoManager.addEggo('Pobbly', 3);
const pobbly3 = eggoManager.addEggo('Pobbly', 5);

// Release extras
eggoManager.releaseEggo(pobbly2); // Get ~10 tokens
eggoManager.releaseEggo(pobbly3); // Get ~11 tokens

// Convert tokens to XP for main Pobbly
const tokens = eggoManager.collection.getTokens(1); // Species ID 1 = Pobbly
eggoManager.convertTokensToXP(1, 5, pobbly1); // 5 tokens = 2500 XP
```

### Example 4: Stat Validation
```javascript
// Validate all calculations
const isValid = eggoManager.database.validateCalculations();

// Check specific Eggo
const pobblyL15 = eggoManager.database.calculateStatsAtLevel(1, 15);
console.log(pobblyL15);
// { hp: 468, atk: 31, def: 31, spd: 23, fok: 23 }
```

---

## Test Data

The test page (`test-eggo-system.html`) includes:

1. **Initial Collection:**
   - Pobbly (Level 1)
   - Glimmu (Level 3)
   - Randal (Level 1)

2. **Test Scenario:**
   - Give 100 XP to Pobbly
   - Pobbly levels up to Level 2
   - Stats increase according to growth formula

3. **Validation:**
   - All 46 Eggo stat calculations validated
   - XP formula verification
   - Token system testing
   - Battle XP distribution

---

## UI Features (collection.html)

1. **Collection Grid:**
   - Card display for each owned Eggo
   - Real-time stat display
   - XP progress bars
   - Rarity color coding

2. **Team Management:**
   - 3 active team slots
   - Drag-free team composition
   - Quick add/remove buttons

3. **Actions:**
   - Add/Remove from team
   - Give test XP (+100)
   - Release for tokens
   - Token conversion (future feature)

4. **Filters:**
   - All, COM, UNC, RAR, EPIC, LEG, MYTH
   - Instant filtering

5. **Notifications:**
   - Level up celebrations
   - Release confirmations
   - Team updates
   - Error handling

6. **Data Persistence:**
   - Auto-save to localStorage
   - Survives page reloads
   - Clear data option

---

## Performance

- **Database lookup:** O(1) using Map
- **Collection operations:** O(1) for inventory, O(n) for filters
- **Stat calculations:** Cached in PlayerEggo.currentStats
- **Storage:** JSON serialization, ~5KB for 20 Eggos

---

## Browser Compatibility

- Modern browsers with ES6 support
- localStorage API required
- Fetch API for database loading

---

## Future Enhancements

1. **Evolution System:**
   - Track evolution requirements
   - Handle item-based evolutions
   - Evolution animations

2. **Advanced Token Features:**
   - Token shop
   - Multi-species token conversion
   - Token trading

3. **Battle System Integration:**
   - Link with battle mechanics
   - Skill usage
   - Type effectiveness

4. **Statistics:**
   - Battle history
   - Damage dealt tracking
   - Favorite Eggos

5. **Sorting & Search:**
   - Sort by level, stats, rarity
   - Name search
   - Type filtering

---

## Running the System

### Method 1: Test Page
```bash
# Open in browser (requires local server for fetch)
python3 -m http.server 8000
# Visit: http://localhost:8000/test-eggo-system.html
```

### Method 2: Collection UI
```bash
# Visit: http://localhost:8000/collection.html
```

### Method 3: Standalone Usage
```javascript
// Include scripts in your HTML
<script src="game/src/js/eggo-database.js"></script>
<script src="game/src/js/player-collection.js"></script>
<script src="game/src/js/eggo-manager.js"></script>

// Use the manager
eggoManager.initialize().then(() => {
  // Your code here
});
```

---

## Support

For issues or questions about the Eggo Management System:
1. Check console for detailed error messages
2. Verify database JSON is accessible
3. Check localStorage quota (5MB limit)
4. Clear localStorage if data becomes corrupted

---

**Built for Eggaria - The ultimate Eggo collection game!**
