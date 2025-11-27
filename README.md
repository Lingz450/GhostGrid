# 🧠 Memory Quest ⚡

A beautifully crafted collection of brain-training games built with React. Test your memory, logic, and problem-solving skills!

![Memory Quest](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![Games](https://img.shields.io/badge/Games-2-purple?style=for-the-badge)

## 🎮 Games Included

### 1. 🃏 Memory Match
A premium memory card matching game with multiple themes and difficulty levels.

**Features:**
- 🎨 **6 Stunning Themes**: Cosmic, Neon, Nature, Ocean, Sunset, Midnight
- 🎯 **3 Difficulty Levels**: Easy (2×4), Medium (4×4), Hard (6×6)
- 🏆 **10 Achievements**: Bronze to Platinum tier rewards
- 📊 **Advanced Statistics**: Track wins, streaks, and perfect games
- 🔊 **Dynamic Sound Effects**: Professional audio feedback
- 🎉 **Combo System**: Chain matches for multipliers
- 💾 **Auto-Save**: Progress saved automatically

### 2. 🔲 Zip Path
A calming path-completion puzzle game where you fill every cell in sequence.

**Features:**
- 🧩 **Multiple Levels**: Progressive difficulty
- 💡 **Smart Hints**: Get help when stuck
- 🎯 **Path Tracking**: Visual feedback on progress
- ⚡ **Quick Restart**: Try again instantly
- 📈 **Progress Counter**: See cells left and completion percentage

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**
```bash
cd memory-quest
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
```

## 🎯 How to Play

### Memory Match
1. **Choose Your Theme**: Select from 6 unique visual themes
2. **Select Difficulty**: Start with Easy or challenge yourself
3. **Find Matches**: Click cards to flip and find matching pairs
4. **Build Combos**: Match cards quickly (within 3s) for combo multipliers
5. **Track Progress**: Monitor time, moves, and accuracy
6. **Unlock Achievements**: Complete challenges for rewards

### Zip Path
1. **Start at Cell 1**: Begin your path from the marked starting cell
2. **Fill Every Cell**: Complete a continuous path through all cells
3. **Follow the Sequence**: Progress through numbered cells in order
4. **Use Hints**: Get help if you're stuck (no penalty!)
5. **Complete the Grid**: Fill 100% to win

## 🏅 Achievements (Memory Match)

| Achievement | Tier | Description |
|-------------|------|-------------|
| 🎉 First Steps | Bronze | Win your first game |
| ⚡ Speed Demon | Gold | Win Easy in under 30s |
| 🧠 Perfect Memory | Gold | Win Medium with perfect moves |
| 🔥 Combo Master | Silver | Get a 5x combo |
| 👑 Hard Mode Champion | Gold | Complete Hard difficulty |
| 🎨 Theme Collector | Silver | Try all themes |
| 💪 Persistent | Bronze | Play 10 games |
| 💎 Flawless Victory | Platinum | Win with perfect score |
| 🏃 Speed Runner | Silver | Win any game in under 60s |
| ✅ Completionist | Platinum | Unlock all achievements |

## 📊 Statistics Tracked

- **Games Played**: Total number of games started
- **Games Won**: Successfully completed games
- **Win Rate**: Percentage of games won
- **Best Streak**: Highest consecutive wins
- **Average Moves**: Mean moves per won game
- **Average Time**: Mean completion time
- **Fastest Win**: Your quickest victory
- **Perfect Games**: Flawless wins counter

## 🛠️ Technologies Used

### Core
- **React 18.2.0**: Modern UI framework with hooks
- **CSS3**: Advanced styling with animations
- **Web Audio API**: Dynamic sound generation
- **LocalStorage API**: Persistent data storage

### Modern Features
- **useMemo & useCallback**: Performance optimization
- **Custom Hooks**: Reusable logic (useSound)
- **CSS Variables**: Dynamic theming
- **Glassmorphism**: Modern UI design
- **Responsive Design**: Mobile-first approach

## 🎨 Design Features

### Visual Excellence
- **Glassmorphism**: Frosted glass effects with backdrop blur
- **Neomorphic Elements**: Soft shadows and depth
- **Gradient Meshes**: Dynamic animated backgrounds
- **Premium Animations**: Spring physics and smooth transitions
- **Modern Typography**: Inter + Space Grotesk fonts

### User Experience
- **Smooth 60fps**: Hardware-accelerated animations
- **Touch-Friendly**: Optimized for mobile devices
- **Keyboard Support**: Full accessibility
- **Reduced Motion**: Respects user preferences
- **Dark Theme**: Eye-friendly design

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎮 Game Architecture

```
src/
├── components/
│   ├── MemoryGame.jsx    # Memory match game
│   ├── MemoryGame.css    # Memory game styles
│   ├── ZipGame.jsx       # Zip path puzzle
│   └── ZipGame.css       # Zip game styles
├── features/
│   ├── memory-game/
│   │   ├── hooks/
│   │   │   └── useSound.js    # Sound system hook
│   │   └── utils/
│   │       └── storage.js     # LocalStorage utilities
│   └── zip/
│       └── levels.js          # Zip game levels
├── App.js               # Main app with game switcher
├── App.css             # App-level styles
└── index.js            # React entry point
```

## 🎨 Customization

### Adding New Memory Themes

Edit `src/components/MemoryGame.jsx`:

```javascript
const CARD_THEMES = {
  yourTheme: {
    name: 'Your Theme',
    cards: ['🎮', '🎲', ...], // 18 unique emojis
    gradient: 'linear-gradient(135deg, #color1, #color2)',
    accent: '#accentColor',
    particles: '✨',
    description: 'Theme description'
  }
};
```

### Adding New Achievements

Add to the `ACHIEVEMENTS` array:

```javascript
{
  id: 'unique_id',
  name: 'Achievement Name',
  icon: '🏆',
  description: 'Description',
  tier: 'gold' // bronze, silver, gold, platinum
}
```

### Adding Zip Path Levels

Edit `src/features/zip/levels.js`:

```javascript
{
  id: 2,
  size: 6,
  solution: [[0,0], [0,1], ...],
  numberedCells: { 1: [0,0], 2: [5,5] }
}
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Development

### Project Structure
- **Modern React**: Functional components with hooks
- **Performance**: Memoization and optimized renders
- **Accessibility**: ARIA labels and keyboard support
- **Best Practices**: Clean code and proper error handling

### Key Features
- **Type-safe**: PropTypes for components
- **Modular**: Feature-based architecture
- **Scalable**: Easy to add new games
- **Maintainable**: Well-documented code

## 🌟 Roadmap

- [ ] Add more Zip Path levels
- [ ] Implement daily challenges
- [ ] Add multiplayer mode
- [ ] Create leaderboards
- [ ] Add more mini-games
- [ ] Implement social sharing with images
- [ ] Add tutorial mode
- [ ] Create mobile app version

## 🎯 Performance

- **Bundle Size**: < 500KB (optimized)
- **First Paint**: < 1s
- **Smooth 60fps**: All animations
- **Lighthouse Score**: 95+

## 📧 Support

Found a bug? Have a suggestion? Open an issue on GitHub!

---

**Built with ❤️ for brain training enthusiasts**

**Happy Gaming! 🎮🧠**
