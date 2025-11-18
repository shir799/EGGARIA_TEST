# EGGARIA UI Visual Reference Guide

## Visual Layout Structure

```
╔════════════════════════════════════════════════════════════════╗
║                          HUD HEADER                             ║
║  🥚 Shell: 5,420         EGGARIA         💰 ECcoin: 1,250 ⚙️   ║
╠════════════════════════════════════════════════════════════════╣
║  ████████████████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ ║
║  Level 5 (450/1000 XP)                                          ║
╠════════════════════════════════════════════════════════════════╣
║  🥚 Clicker  ⚔️ Battle  📖 Collection  🏪 Shop  🗺️ Map         ║
╠════════════════════════════════════════════════════════════════╣
║                                                                  ║
║                      MAIN CONTENT AREA                           ║
║                   (Tab content displays here)                    ║
║                                                                  ║
║                                                                  ║
╠════════════════════════════════════════════════════════════════╣
║                      © 2024 Eggaria RPG                          ║
║                 Free assets from OpenGameArt.org                 ║
╚════════════════════════════════════════════════════════════════╝
```

---

## Tab Views in Detail

### TAB 1: 🥚 CLICKER

```
                    CLICKER TAB
                  Click to gain Shell

                    ┌─────────────┐
                    │             │
                    │   🥚🌟✨    │  ← Golden egg (200x200px)
                    │             │     with radial gradient
                    │   GLOWING   │     and 3D shadow effect
                    │             │
                    └─────────────┘

            ┌──────────────────────────────┐
            │  STATS GRID (3 columns)      │
            ├──────────────────────────────┤
            │ ┌─────────┐ ┌─────────┐ ┌────┐
            │ │ Current │ │ Total   │ │ Per│
            │ │ Click   │ │ Clicks  │ │Min│
            │ │    1    │ │ 12,450K │ │150│
            │ └─────────┘ └─────────┘ └────┘
            └──────────────────────────────┘

            QUICK UPGRADES (3 cards)
            ┌────────────┬────────────┬────────────┐
            │ 📈 Power   │ ✨ Magic   │ 🔒 Legend  │
            │ Power Up   │ Magic Egg  │ ary        │
            │ 100 Shell  │ 500 ECcoin │ Locked     │
            └────────────┴────────────┴────────────┘
                (Green)      (Orange)    (Gray)
```

### TAB 2: ⚔️ BATTLE

```
                    BATTLE TAB
            Deploy your Eggos to battle enemies

            Your Team        VS      Enemy
        ┌────────────┐            ┌────────────┐
        │            │            │            │
        │  🟨 Lv.12  │            │  🟪 Lv.10  │
        │  Golden    │     VS     │  Shadow    │
        │            │            │            │
        ├────────────┤            └────────────┘
        │            │
        │  🔵 Lv.8   │
        │  Turquoise │
        │            │
        ├────────────┤
        │            │
        │  🔴 Lv.5   │
        │  Crimson   │
        │            │
        └────────────┘

        ┌─────────────────────────────────┐
        │  [Start Battle]  [Auto Battle]  │
        └─────────────────────────────────┘

        BATTLE LOG (Dark themed box)
        ┌─────────────────────────────────┐
        │ Golden used Attack! (45 dmg)   │
        │ Shadow used Defend! (20 block)  │
        │ ✅ Victory! +250 Shell +50 XP  │
        └─────────────────────────────────┘
```

### TAB 3: 📖 COLLECTION

```
            COLLECTION TAB
         Manage your Egg creatures

    [All] [Fire] [Water] [Nature] [Light]  ← Filter buttons

    ┌──────────┐  ┌──────────┐  ┌──────────┐
    │          │  │          │  │          │
    │   🔥     │  │   💧     │  │   🌿     │
    │          │  │          │  │          │
    │ Flameling│  │ Aquavian │  │ Sproutlet│
    │ Fire Lv12│  │ Water Lv8│  │ Nature L1│
    │ ATK:18   │  │ DEF:22   │  │ SPD:19   │
    └──────────┘  └──────────┘  └──────────┘

    ┌──────────┐  ┌──────────┐  ┌──────────┐
    │          │  │          │  │          │
    │   ⭐     │  │   🌙     │  │    ?     │
    │          │  │          │  │          │
    │Luminant  │  │ Nyxling  │  │ Unknown  │
    │ Light Lv5│  │ Dark Lv10│  │ Locked   │
    │ SA:25    │  │ SD:20    │  │ ??       │
    └──────────┘  └──────────┘  └──────────┘

    Note: Each card has colored background matching type
          Hover = lifts up with glow & border change
```

### TAB 4: 🏪 SHOP

```
            SHOP TAB
       Purchase upgrades and items

  [Upgrades] [Items] [Special]  ← Shop tabs

  UPGRADES SECTION:
  ┌─────────────┬─────────────┬─────────────┬─────────────┐
  │             │             │             │             │
  │     📈      │     ⚡      │     🔄      │     🔒      │
  │             │             │             │             │
  │ Click Power │ Generator   │ Auto        │ Mega Egg    │
  │    +10      │   Boost     │ Clicker L.1 │ (Locked)    │
  │             │             │             │             │
  │  100 🥚    │  250 💰     │  500 💰     │ 9999 💰    │
  │             │             │             │             │
  │  [Buy]      │  [Buy]      │  [Buy]      │ [Locked]    │
  └─────────────┴─────────────┴─────────────┴─────────────┘

  ITEMS SECTION:
  ┌─────────────┬─────────────┐
  │     💊      │     🎁      │
  │ XP Potion   │ Mystery Box │
  │  +50 XP     │ Random Eggo │
  │  50 💰     │  300 💰     │
  │  [Buy]      │  [Buy]      │
  └─────────────┴─────────────┘

  SPECIAL SECTION:
  ┌──────────────────────────┐
  │          ⭐              │
  │    Premium Pass          │
  │ +50% XP & Shell gains    │
  │     for 7 days           │
  │       4999 💰            │
  │    [PREMIUM BUTTON]      │
  └──────────────────────────┘
```

### TAB 5: 🗺️ MAP

```
            WORLD MAP
        Explore regions to find powerful Eggos

    ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
    │              │  │              │  │              │
    │      🌲      │  │      🔥      │  │      💧      │
    │              │  │              │  │              │
    │ Emerald      │  │ Inferno Peak │  │ Crystal      │
    │ Forest       │  │              │  │ Lagoon       │
    │ Lv: 1-5      │  │ Lv: 5-10     │  │ Lv: 8-12     │
    │ [Explore]    │  │ [Explore]    │  │ [Explore]    │
    └──────────────┘  └──────────────┘  └──────────────┘

    ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
    │              │  │              │  │              │
    │      ⭐      │  │      🌙      │  │      👑      │
    │              │  │              │  │              │
    │ Celestial    │  │ Void Abyss   │  │ ???          │
    │ Realm        │  │              │  │              │
    │ Lv 20+ ⛔   │  │ Lv 30+ ⛔   │  │ Coming Soon  │
    │ [Locked]     │  │ [Locked]     │  │ [Soon]       │
    └──────────────┘  └──────────────┘  └──────────────┘

    REGION LEGEND
    ┌─────────────────────────┐
    │ 🟢 Nature Region        │
    │ 🔴 Fire Region          │
    │ 🔵 Water Region         │
    └─────────────────────────┘
```

---

## Settings Modal Popup

```
              Semi-transparent overlay (70% black)

              ┌──────────────────────────┐
              │ ⚙️ SETTINGS            ✕ │
              ├──────────────────────────┤
              │                          │
              │  ☑ Sound Effects         │
              │                          │
              │  ☑ Background Music      │
              │                          │
              │  ☑ Animations           │
              │                          │
              ├──────────────────────────┤
              │                          │
              │  [Save Game]             │
              │                          │
              │  [Load Game]             │
              │                          │
              │  [Reset Game] (Red)      │
              │                          │
              └──────────────────────────┘
```

---

## Color Palette Visualization

### Primary Colors

```
Golden Yellow (#FFD700)
████████████████████
Used for: Buttons, titles, active states, accents

Turquoise (#40E0D0)
████████████████████
Used for: Secondary buttons, borders, hover states

Dark Blue (#1a1a2e)
████████████████████
Used for: Main background, card backgrounds
```

### Secondary Colors

```
Success Green (#52B788)
████████████████████
Used for: Success messages, nature Eggos, victory text

Danger Red (#FF6B6B)
████████████████████
Used for: Danger buttons, fire Eggos, error states

Warning Orange (#FFB627)
████████████████████
Used for: Locked regions, expensive items, warnings
```

---

## Hover & Interactive States

### Button States

```
NORMAL STATE:
┌─────────────┐
│  [Button]   │
└─────────────┘

HOVER STATE:
┌─────────────┐
│  [Button]   │ ← Lifted 2-4px
└─────────────┘    with glow effect

ACTIVE/CLICK STATE:
┌─────────────┐
│  [Button]   │ ← Scales down 98%
└─────────────┘    ripple effect
```

### Card States

```
NORMAL:
┌─────────────────┐
│  Normal Card    │
└─────────────────┘

HOVER:
    ↑↑↑
┌─────────────────┐ ← Lifts up
│  Glow Card      │    Border changes
└─────────────────┘    Scale 1.02-1.08
  ✨ ✨ ✨

LOCKED:
┌─────────────────┐
│ 🔒 Locked Card  │ ← Opacity 60%
│ (Grayed out)    │   Cursor: not-allowed
└─────────────────┘
```

---

## Responsive Breakpoints

### Desktop (1024px+)
```
Full 3-column layout, all features visible
Tab labels shown, icons + text
Large margins and spacing
Animations enabled
```

### Tablet (768px - 1023px)
```
2-column layout for grids
Tab labels visible
Medium spacing
Some animations
```

### Mobile (375px - 767px)
```
1-column or 2-column layout
Tab labels hidden (icon-only when not active)
Tight spacing
Navigation drawer or horizontal scroll
```

### Small Mobile (< 375px)
```
Single column everything
Minimal spacing
Essential features only
Touch-optimized (50px+ tap targets)
```

---

## Animation Showcase

### Click Feedback Animation

```
Step 1: User clicks golden egg
        ↓
Step 2: "+1 Shell" text appears at cursor
        ✨ +1 Shell
        ↓
Step 3: Text floats upward over 0.8s
          ✨ +1 Shell
            (moves up)
        ↓
Step 4: Text fades out and disappears
        (invisible)
```

### Tab Switch Animation

```
Current Tab: Clicker (visible)
        ↓ (User clicks Battle tab)
1. Clicker tab fades out (0.3s)
2. Battle tab fades in (0.3s)
3. Content smoothly transitions
4. Layout updates
```

### Ripple Effect (Button Click)

```
Click point on button
        ↓
Expanding circle appears
  ⟳ ⟳ ⟳  (ripple wave)
        ↓
Grows and fades over 0.6s
        ↓
Disappears (invisible)
```

### Pulsing Upgrade Card

```
Normal size ↔ 1.02x size (2s loop)
Opacity 1.0 ↔ 0.8 opacity
Continuous smooth animation
Draws attention to available upgrades
```

---

## Typography & Text Styles

### Header Text
```
EGGARIA (Main Title)
Font: Bold gradient text
Size: 2.5rem (40px)
Color: Golden → Turquoise gradient
Effect: Text shadow for depth
```

### Section Headers
```
Golden Egg / Auto-Battles / Collection
Font: Semi-bold sans-serif
Size: 2rem (32px)
Color: Golden yellow
```

### Card Titles
```
Flameling / Upgrade Name / Region Name
Font: Bold
Size: 1.25rem (20px)
Color: White
```

### Body Text
```
Descriptions, stats, prices
Font: Regular
Size: 1rem (16px)
Color: Light gray or white
Spacing: Line-height 1.6
```

### Small Text
```
Badges, status, hints
Font: Regular
Size: 0.875rem (14px)
Color: Gray or muted colors
```

---

## Spacing & Layout Grid

### Vertical Spacing
```
Header + XP Bar:     72px fixed height
Tab Navigation:      ~60px height
Content padding:     3rem (48px) top/bottom
Card gaps:          1.5rem (24px)
Element gaps:       1rem (16px)
```

### Horizontal Layout
```
Content max-width:   1200px (centered)
Container padding:   1.5rem (24px) sides
Card columns:        Auto-fit minmax(200px, 1fr)
                     Grid layout (responsive)
Mobile padding:      1rem (16px) sides
```

---

## Icon Usage

### Navigation Icons
```
🥚 Clicker    (Egg)
⚔️ Battle     (Crossed swords)
📖 Collection (Book)
🏪 Shop       (Store)
🗺️ Map        (Map)
```

### Status Icons
```
🔒 Locked
✨ Featured/Special
⚡ Power/Energy
💰 Money/Currency
📈 Growth/Increase
🔥 Fire type
💧 Water type
🌿 Nature type
⭐ Light type
🌙 Dark type
```

---

## Glow Effects Visualization

### Golden Glow (Active state)
```
████████
██████████
██████████  ← Egg button active
██████████
████████

Outer: 0 0 40px rgba(255,215,0,0.3)
Inner: 0 0 20px rgba(255,215,0,0.6)
```

### Turquoise Glow (Secondary state)
```
████████
██████████
██████████  ← Card hover
██████████
████████

Outer: 0 0 40px rgba(64,224,208,0.3)
Inner: 0 0 20px rgba(64,224,208,0.6)
```

---

## Mobile Layout Example (375px width)

```
┌──────────────────────────┐
│🥚 Shell 5K  EGGARIA  💰│
│            Coin         │
├──────────────────────────┤
│████████████░░░░░░░░░░░░│
│Level 5 (450/1000)        │
├──────────────────────────┤
│ 🥚 ⚔️ 📖 🏪 🗺️         │
│ (tabs scroll if needed)  │
├──────────────────────────┤
│                          │
│  Golden Egg              │
│  (150x150px on mobile)   │
│                          │
│  [Stat] [Stat] [Stat]    │
│                          │
│  [Upgrade] [Upgrade]     │
│  [Upgrade]               │
│                          │
└──────────────────────────┘
```

---

## Dark Mode (Current Theme)

The framework uses a dark theme throughout:

```
Background Colors:
  Primary:   #1a1a2e (Very dark blue - almost black)
  Secondary: #16213e (Dark blue)
  Tertiary:  #0f3460 (Slightly lighter blue)

Text Colors:
  Primary:   #ffffff (White)
  Secondary: #b0b0b0 (Light gray)
  Disabled:  #666666 (Darker gray)

Borders:
  Active:    #40E0D0 (Turquoise)
  Normal:    #666666 (Gray)
  Accent:    #FFD700 (Golden)
```

This creates excellent contrast and is easy on the eyes, especially for extended gaming sessions.

---

## Summary Stats

```
Total UI Components:    50+
Total Animations:       6 keyframes
CSS Variables:          50+
Responsive Breakpoints: 4
Color Scheme Colors:    9
Font Sizes:             7 levels
Spacing Scale:          7 levels
Border Radius Levels:   5
Shadow Depths:          4
Glow Effects:           2 main types
```

This is a **complete, professional UI system** ready for development and deployment!

🥚 Happy building! ✨
