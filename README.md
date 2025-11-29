# 🚗 Pro Box - Road Crosser Game

A modern HTML5 canvas-based road crossing game with intelligent AI, multiple levels, and immersive gameplay.

## 🎮 Game Features

### Core Gameplay
- **10 Progressive Levels** - Each with unique challenges and difficulty
- **Smart AI Auto-Cross** - Intelligent crosswalk selection based on traffic analysis
- **Realistic Traffic System** - 8 lanes with varied speeds and patterns
- **Crosswalk Scoring** - Bonus points for using designated crossing areas
- **Comfort Zones** - Safe areas for strategic pausing

### Visual & Audio
- **Enhanced Graphics** - Realistic car sprites, person character, animated backgrounds
- **Dynamic Weather** - Moving clouds, twinkling stars, day/night cycle
- **Background Music** - Procedural melody system
- **Sound Effects** - Collision, coin collection, level progression sounds
- **Particle Effects** - Visual feedback for all game events

### Controls
- **Keyboard**: Arrow Keys or WASD for movement
- **Touch**: Swipe gestures for mobile devices
- **Auto-Cross**: Enter key to enable intelligent crossing
- **Pause**: Spacebar (only in comfort zones)

## 🚀 How to Play

1. **Objective**: Guide your character from the bottom to the top of the screen
2. **Avoid Cars**: Stay clear of moving vehicles in the 8 traffic lanes
3. **Use Crosswalks**: Cross at designated areas for bonus points
4. **Collect Coins**: Gather golden coins for extra score
5. **Reach Goal**: Complete all 10 levels to become a Road Crossing Master!

## 📁 File Structure

```
GAMES/
├── index.html              # Main game file (monolithic)
├── index_modular.html      # Modular version
├── js/                     # Modular JavaScript files
│   ├── gameState.js        # Game state management
│   ├── player.js           # Player character logic
│   ├── traffic.js          # Traffic system
│   ├── audio.js            # Sound and music
│   └── game.js             # Main game loop
└── README.md               # This file
```

## 🎯 Level Progression

1. **Tutorial** - Learn the basics with slower traffic
2. **City Streets** - Normal traffic patterns
3. **Rush Hour** - Heavy traffic, closer gaps
4. **Night Drive** - Reduced visibility, reflective vest
5. **Highway** - High-speed traffic
6. **Storm** - Weather effects, challenging conditions
7. **Construction** - Mixed lane speeds
8. **Bus Route** - Large vehicles, wider obstacles
9. **Motorcycle Lane** - Fast, tight spacing
10. **Final Challenge** - Ultimate difficulty test

## 🛠️ Technical Features

- **HTML5 Canvas** rendering
- **Web Audio API** for sound
- **LocalStorage** for high score persistence
- **Responsive Design** for mobile compatibility
- **Modular Architecture** for maintainability

## 🎨 Game Mechanics

### Scoring System
- Base crossing: 20 + (level × 10) points
- Crosswalk bonus: +10 per crosswalk used
- Coin collection: +5 points each
- Level completion bonus: +15 × level

### Safety Features
- **Comfort Zones**: Safe areas at crosswalks for pausing
- **Invulnerability Frames**: Brief protection after getting hit
- **Visual Indicators**: Clear feedback for safe/dangerous areas
- **Smart Crossing**: AI analyzes traffic patterns for optimal routes

## 🚀 Getting Started

1. Clone this repository
2. Open `index.html` in a web browser
3. Click anywhere to enable audio
4. Use arrow keys or WASD to move
5. Press Enter for auto-cross mode

## 🎵 Audio Features

- **Background Music**: Procedural C-major scale melody
- **Sound Effects**: Collision, collection, achievement sounds
- **Audio Controls**: Separate toggles for music and sound effects
- **Web Audio**: High-quality procedural audio generation

## 📱 Mobile Support

- **Touch Controls**: Swipe to move in any direction
- **Responsive UI**: Optimized for mobile screens
- **Performance**: Smooth 60fps gameplay on mobile devices

## 🏆 Achievements

- Complete all 10 levels to earn "Road Crossing Master" title
- High score tracking with local persistence
- Progressive difficulty with unique level themes

---

**Enjoy the game and stay safe crossing those virtual roads!** 🚶‍♂️🚗