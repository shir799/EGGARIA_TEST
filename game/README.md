# EGGARIA - Golden Egg Clicker Game

## 🎮 Game Overview
EGGARIA is an idle-clicker game where you click a Golden Egg to collect Shells, purchase upgrades, and convert Shells into ECcoins!

## 🚀 Quick Start

### Testing Locally

1. **Open the game:**
   - Simply open `index.html` in your web browser
   - Double-click the file, or right-click and select "Open with" your browser
   - No web server required!

2. **Alternative (using Python web server):**
   ```bash
   cd game
   python3 -m http.server 8000
   ```
   Then open: `http://localhost:8000`

3. **Alternative (using Node.js http-server):**
   ```bash
   cd game
   npx http-server -p 8000
   ```
   Then open: `http://localhost:8000`

## 🎯 How to Play

1. **Click the Golden Egg** to earn Shells
2. **Purchase Upgrades** to increase your earning power
   - Click Power upgrades increase Shells per click
   - Auto-Clicker upgrades generate Shells automatically
3. **Convert Shells to ECcoins** (1000 Shells = 1 ECcoin)
4. **Progress is auto-saved** every 10 seconds
5. **Close and return** - Your progress is saved, and you'll earn offline progress!

## 📁 Project Structure

```
/game
  /src
    /js
      - main.js         # Game initialization, loop, save/load
      - clicker.js      # Golden Egg click mechanics
      - economy.js      # Shells & ECcoins management
      - upgrades.js     # Upgrade system & purchasing
    /css
      - main.css        # Global styles & layout
      - clicker.css     # Golden Egg animations
    /assets
      - (placeholder for future images)
  index.html           # Main game file
  README.md            # This file
```

## 🏗️ Architecture

### **Modular JavaScript Design**

1. **Economy Module** (`economy.js`)
   - Manages Shells and ECcoins
   - Handles resource production rates
   - Conversion system

2. **Clicker Module** (`clicker.js`)
   - Click event handling
   - Visual feedback (animations, floating text)
   - Golden Egg interactions

3. **Upgrades Module** (`upgrades.js`)
   - Upgrade definitions and management
   - Purchase logic
   - Effect application

4. **Main Controller** (`main.js`)
   - Game initialization
   - Main game loop (10 FPS)
   - Save/Load system (localStorage)
   - Offline progress calculation
   - UI coordination

### **Key Features**

✅ **Pure JavaScript** - No frameworks, vanilla JS only
✅ **localStorage Persistence** - Auto-save every 10 seconds
✅ **Offline Progress** - Earn Shells while away (capped at 1 hour)
✅ **Responsive Design** - Works on desktop, tablet, and mobile
✅ **Smooth Animations** - CSS transitions and keyframe animations
✅ **Visual Feedback** - Floating text, button states, egg pulsing

## 🎨 Upgrades Available

### Click Power Upgrades
- **Basic Egg Training** - +1 Shell/click (FREE)
- **Enhanced Clicking** - +5 Shells/click (100 Shells)
- **Golden Touch** - +10 Shells/click (500 Shells)
- **Master Clicker** - +25 Shells/click (2,000 Shells)

### Auto-Clicker Upgrades
- **Shell Sprinkler** - +1 Shell/sec (500 Shells)
- **Shell Generator** - +5 Shells/sec (2,500 Shells)
- **Shell Factory** - +15 Shells/sec (10,000 Shells)
- **Shell Empire** - +50 Shells/sec (50,000 Shells)

## 💾 Save System

### What's Saved:
- Total Shells
- Total ECcoins
- Click Power
- Shells Per Second
- All purchased upgrades
- Last save timestamp

### How It Works:
- **Auto-save**: Every 10 seconds
- **Manual save**: Click the "Save Now" button
- **Storage**: Browser localStorage
- **Offline progress**: Calculated on load (max 1 hour worth)

## 🎨 Color Scheme

- **Primary**: Golden Yellow (#FFD700)
- **Secondary**: Purple Gradient (#667eea → #764ba2)
- **Accent**: Brown (#8b4513)
- **Success**: Green (#4CAF50)
- **Warning**: Red (#f44336)

## 🔧 Technical Details

### Browser Compatibility
- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Full support

### Performance
- Game loop runs at 10 FPS (100ms intervals)
- Efficient DOM updates (only when needed)
- No memory leaks
- Smooth 60fps animations (CSS-driven)

## 🐛 Testing Checklist

- [x] Golden Egg is clickable and awards Shells
- [x] Click counter updates in real-time
- [x] Upgrades can be purchased
- [x] Click power increases work
- [x] Auto-clickers generate Shells
- [x] Shell → ECcoin conversion works (1000:1)
- [x] Save/Load system works
- [x] Offline progress calculates correctly
- [x] UI is responsive on mobile
- [x] Animations are smooth
- [x] Reset button clears all data

## 🚀 Next Steps (Future Enhancements)

1. Add actual egg images (replace emoji)
2. Sound effects for clicks and purchases
3. More upgrade tiers
4. Prestige system using ECcoins
5. Achievements system
6. Visual themes/skins
7. Multiplayer features
8. Cloud save support

## 📝 License

Created for EGGARIA game project - 2025

---

**Happy Clicking!** 🥚✨
