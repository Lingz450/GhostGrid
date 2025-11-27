import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './MemoryGame.css';
import { useSound } from '../features/memory-game/hooks/useSound';
import {
  DEFAULT_STATS,
  loadStats,
  saveStats,
  loadBestScores,
  saveBestScores,
  loadAchievements,
  saveAchievements,
  resetAllProgress,
} from '../features/memory-game/utils/storage';

// Enhanced card themes with modern color palettes
const CARD_THEMES = {
  cosmic: {
    name: 'Cosmic',
    cards: ['🌙', '⭐', '☀️', '🪐', '🌍', '🚀', '👽', '🛸', '☄️', '🌌', '🔭', '🛰️', '🌟', '✨', '💫', '🌑', '🌕', '🌈'],
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
    accent: '#667eea',
    particles: '✨',
    description: 'Journey through the cosmos'
  },
  neon: {
    name: 'Neon',
    cards: ['💎', '👾', '🎮', '🕹️', '🎯', '🎲', '🎰', '🎪', '🎭', '🎨', '🎬', '🎤', '🎧', '🎸', '🎹', '🎺', '🎻', '🥁'],
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)',
    accent: '#f5576c',
    particles: '⚡',
    description: 'Electric cyberpunk vibes'
  },
  nature: {
    name: 'Nature',
    cards: ['🌸', '🌺', '🌻', '🌷', '🌹', '🍀', '🌿', '🍃', '🦋', '🐝', '🌳', '🍄', '🌵', '🌴', '🍁', '🍂', '🌾', '🪻'],
    gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    accent: '#38ef7d',
    particles: '🍃',
    description: 'Serene natural beauty'
  },
  ocean: {
    name: 'Ocean',
    cards: ['🐋', '🐬', '🦈', '🐙', '🦑', '🦀', '🦞', '🐚', '🪸', '🐠', '🐟', '🦭', '🐳', '🦐', '🪼', '🐡', '🦩', '⚓'],
    gradient: 'linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)',
    accent: '#00c6ff',
    particles: '💧',
    description: 'Dive into deep waters'
  },
  sunset: {
    name: 'Sunset',
    cards: ['🔥', '🌋', '☄️', '💥', '⚡', '🎆', '🎇', '✨', '💫', '🌟', '⭐', '🔆', '☀️', '🌞', '🌅', '🌄', '🕯️', '💡'],
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    accent: '#fa709a',
    particles: '🔥',
    description: 'Golden hour magic'
  },
  midnight: {
    name: 'Midnight',
    cards: ['🦇', '🦉', '🐺', '🌙', '⭐', '💀', '👻', '🎃', '🕷️', '🕸️', '🦴', '☠️', '🧛', '🧟', '🧙', '🔮', '🌑', '🕯️'],
    gradient: 'linear-gradient(135deg, #2d3561 0%, #1f1c2c 100%)',
    accent: '#a29bfe',
    particles: '🌙',
    description: 'Dark and mysterious'
  }
};

// Enhanced achievements with tiers
const ACHIEVEMENTS = [
  { id: 'first_win', name: 'First Steps', icon: '🎉', description: 'Win your first game', tier: 'bronze' },
  { id: 'speed_demon', name: 'Speed Demon', icon: '⚡', description: 'Win Easy in under 30s', tier: 'gold' },
  { id: 'perfect_memory', name: 'Perfect Memory', icon: '🧠', description: 'Win Medium with perfect moves', tier: 'gold' },
  { id: 'combo_master', name: 'Combo Master', icon: '🔥', description: 'Get a 5x combo', tier: 'silver' },
  { id: 'hard_mode', name: 'Hard Mode Champion', icon: '👑', description: 'Complete Hard difficulty', tier: 'gold' },
  { id: 'collector', name: 'Theme Collector', icon: '🎨', description: 'Try all themes', tier: 'silver' },
  { id: 'persistent', name: 'Persistent', icon: '💪', description: 'Play 10 games', tier: 'bronze' },
  { id: 'flawless', name: 'Flawless Victory', icon: '💎', description: 'Win with perfect score', tier: 'platinum' },
  { id: 'speed_runner', name: 'Speed Runner', icon: '🏃', description: 'Win any game in under 60s', tier: 'silver' },
  { id: 'completionist', name: 'Completionist', icon: '✅', description: 'Unlock all achievements', tier: 'platinum' }
];

// Default stats and storage utilities are provided by features/memory-game/utils/storage

const MemoryGame = () => {
  // Game state
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [difficulty, setDifficulty] = useState('medium');
  const [theme, setTheme] = useState('cosmic');
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      const saved = window.localStorage.getItem('memoryGameSoundEnabled');
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });
  
  // UI state
  const [showConfetti, setShowConfetti] = useState(false);
  const [comboCount, setComboCount] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [lastMatchTime, setLastMatchTime] = useState(null);
  const [particles, setParticles] = useState([]);
  const [showStats, setShowStats] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [newAchievement, setNewAchievement] = useState(null);
  const [shareFeedback, setShareFeedback] = useState('');
  
  // Data state
  const [stats, setStats] = useState(loadStats);
  const [bestScores, setBestScores] = useState(loadBestScores);
  const [achievements, setAchievements] = useState(loadAchievements);

  const sound = useSound();
  const currentTheme = CARD_THEMES[theme];

  // Grid configuration
  const gridConfig = useMemo(() => {
    switch (difficulty) {
      case 'easy': return { pairs: 4, cols: 4, rows: 2, name: 'Easy' };
      case 'medium': return { pairs: 8, cols: 4, rows: 4, name: 'Medium' };
      case 'hard': return { pairs: 18, cols: 6, rows: 6, name: 'Hard' };
      default: return { pairs: 8, cols: 4, rows: 4, name: 'Medium' };
    }
  }, [difficulty]);

  // Shuffle algorithm
  const shuffleArray = useCallback((array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }, []);

  // Initialize cards
  const initializeCards = useCallback(() => {
    const { pairs } = gridConfig;
    const selectedEmojis = currentTheme.cards.slice(0, pairs);
    const initialCards = [];
    
    selectedEmojis.forEach((emoji, index) => {
      initialCards.push({ 
        id: index * 2, 
        value: emoji, 
        isFlipped: false, 
        isMatched: false, 
        isMismatched: false,
        matchAnimation: false 
      });
      initialCards.push({ 
        id: index * 2 + 1, 
        value: emoji, 
        isFlipped: false, 
        isMatched: false, 
        isMismatched: false,
        matchAnimation: false 
      });
    });

    return shuffleArray(initialCards);
  }, [gridConfig, currentTheme, shuffleArray]);

  // Particle system
  const createParticles = useCallback((x, y, count = 12) => {
    const newParticles = [];
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: Date.now() + Math.random(),
        x,
        y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6 - 2,
        life: 1,
        emoji: currentTheme.particles
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  }, [currentTheme]);

  // Achievement system
  const unlockAchievement = useCallback((achievementId) => {
    if (!achievements.includes(achievementId)) {
      const newAchievements = [...achievements, achievementId];
      setAchievements(newAchievements);
      saveAchievements(newAchievements);
      
      const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
      setNewAchievement(achievement);
      if (soundEnabled) sound.playAchievement();
      
      setTimeout(() => setNewAchievement(null), 5000);
      
      // Check for completionist
      if (newAchievements.length === ACHIEVEMENTS.length - 1) {
        setTimeout(() => unlockAchievement('completionist'), 1000);
      }
    }
  }, [achievements, soundEnabled, sound]);

  // Reset game
  const resetGame = useCallback(() => {
    setCards(initializeCards());
    setFlippedCards([]);
    setMoves(0);
    setMatchedPairs(0);
    setGameWon(false);
    setDisabled(false);
    setTime(0);
    setIsRunning(false);
    setShowConfetti(false);
    setComboCount(0);
    setMaxCombo(0);
    setLastMatchTime(null);
    setParticles([]);
  }, [initializeCards]);

  // Format time helper (needed early)
  const formatTime = useCallback((seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, []);

  // Computed values (needed before functions that use them)
  const { cols, pairs, name: difficultyName } = gridConfig;
  const scoreKey = `${difficulty}_${theme}`;
  const currentBest = bestScores[scoreKey];
  const progress = pairs > 0 ? (matchedPairs / pairs) * 100 : 0;
  const accuracy = useMemo(() => {
    return moves > 0 ? ((matchedPairs / moves) * 100).toFixed(0) : 100;
  }, [moves, matchedPairs]);
  const achievementProgress = `${achievements.length} / ${ACHIEVEMENTS.length}`;

  // Handle share
  const handleShare = useCallback(async () => {
    const medal = moves <= gridConfig.pairs ? '💎' : maxCombo >= 3 ? '🥇' : '🥉';
    const shareText = `${medal} MEMORY QUEST VICTORY! ${medal}

🎨 Theme: ${currentTheme.name}
🎯 Difficulty: ${gridConfig.name}
👆 Moves: ${moves}
⏱️ Time: ${formatTime(time)}
🎯 Accuracy: ${accuracy}%
${maxCombo > 1 ? `🔥 Max Combo: ${maxCombo}x` : ''}

Beat my score! 🧠⚡
#MemoryQuest`;

    try {
      if (navigator.share && navigator.canShare({ text: shareText })) {
        await navigator.share({ title: 'Memory Quest Victory!', text: shareText });
        setShareFeedback('Shared! 🎉');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        setShareFeedback('Copied to clipboard! 📋');
      } else {
        setShareFeedback('Could not share 😕');
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        setShareFeedback('Share cancelled');
      }
    }
    
    setTimeout(() => setShareFeedback(''), 3000);
  }, [moves, gridConfig, currentTheme, time, maxCombo, accuracy, formatTime]);

  // Handle progress reset
  const handleResetProgress = useCallback(() => {
    if (!window.confirm('⚠️ Reset all progress? This will clear:\n• Statistics\n• Achievements\n• Best scores\n\nThis cannot be undone!')) {
      return;
    }
    
    resetAllProgress();

    setStats(DEFAULT_STATS);
    setAchievements([]);
    setBestScores({});
    setShareFeedback('Progress reset ♻️');
    setShowStats(false);
    setShowAchievements(false);
    
    setTimeout(() => setShareFeedback(''), 3000);
  }, []);

  // Effects
  useEffect(() => {
    resetGame();
  }, [difficulty, theme, resetGame]);

  useEffect(() => {
    let interval;
    if (isRunning && !gameWon) {
      interval = setInterval(() => setTime(prev => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, gameWon]);

  useEffect(() => {
    if (particles.length === 0) return;
    
    const interval = setInterval(() => {
      setParticles(prev => 
        prev
          .map(p => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.3,
            life: p.life - 0.025
          }))
          .filter(p => p.life > 0)
      );
    }, 50);

    return () => clearInterval(interval);
  }, [particles.length]);

  useEffect(() => {
    try {
      window.localStorage.setItem('memoryGameSoundEnabled', JSON.stringify(soundEnabled));
    } catch {
      // ignore persistence errors
    }
  }, [soundEnabled]);

  // Card click handler
  const handleCardClick = useCallback((id, event) => {
    if (disabled || gameWon) return;
    
    const clickedCard = cards.find(card => card.id === id);
    if (clickedCard.isMatched || clickedCard.isFlipped) return;

    if (soundEnabled) sound.playFlip();
    if (!isRunning) setIsRunning(true);
    
    const newFlippedCards = [...flippedCards, id];
    setFlippedCards(newFlippedCards);
    setCards(cards.map(card => 
      card.id === id ? { ...card, isFlipped: true, isMismatched: false } : card
    ));
    
    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1);
      setDisabled(true);
      
      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find(card => card.id === firstId);
      const secondCard = cards.find(card => card.id === secondId);

      if (firstCard.value === secondCard.value) {
        if (soundEnabled) sound.playMatch();
        
        const rect = event.currentTarget.getBoundingClientRect();
        createParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, 15);
        
        const now = Date.now();
        if (lastMatchTime && now - lastMatchTime < 3000) {
          const newCombo = comboCount + 1;
          setComboCount(newCombo);
          if (newCombo > maxCombo) setMaxCombo(newCombo);
          if (newCombo >= 5 && soundEnabled) sound.playCombo();
        } else {
          setComboCount(1);
        }
        setLastMatchTime(now);
        
        setMatchedPairs(prev => prev + 1);
        setCards(prevCards => prevCards.map(card => 
          card.id === firstId || card.id === secondId 
            ? { ...card, isMatched: true, matchAnimation: true } 
            : card
        ));
        
        setTimeout(() => {
          setCards(prevCards => prevCards.map(card => 
            card.id === firstId || card.id === secondId 
              ? { ...card, matchAnimation: false } 
              : card
          ));
        }, 600);
        
        setFlippedCards([]);
        setDisabled(false);
      } else {
        if (soundEnabled) sound.playMismatch();
        setComboCount(0);
        
        setCards(prevCards => prevCards.map(card => 
          card.id === firstId || card.id === secondId 
            ? { ...card, isMismatched: true } 
            : card
        ));
        
        setTimeout(() => {
          setCards(prevCards => prevCards.map(card => 
            card.id === firstId || card.id === secondId 
              ? { ...card, isFlipped: false, isMismatched: false } 
              : card
          ));
          setFlippedCards([]);
          setDisabled(false);
        }, 1000);
      }
    }
  }, [disabled, gameWon, cards, soundEnabled, sound, isRunning, flippedCards, lastMatchTime, comboCount, maxCombo, createParticles]);

  // Win condition
  useEffect(() => {
    const { pairs } = gridConfig;
    if (matchedPairs > 0 && matchedPairs === pairs && !gameWon) {
      setIsRunning(false);
      setGameWon(true);
      setShowConfetti(true);
      if (soundEnabled) sound.playWin();
      
      // Update stats
      const updatedThemes = Array.from(new Set([...stats.themesPlayed, theme]));
      const isPerfect = moves === pairs;
      const newStats = {
        ...stats,
        gamesPlayed: stats.gamesPlayed + 1,
        gamesWon: stats.gamesWon + 1,
        totalMoves: stats.totalMoves + moves,
        totalTime: stats.totalTime + time,
        themesPlayed: updatedThemes,
        currentStreak: stats.currentStreak + 1,
        bestStreak: Math.max(stats.bestStreak, stats.currentStreak + 1),
        fastestWin: stats.fastestWin ? Math.min(stats.fastestWin, time) : time,
        perfectGames: isPerfect ? stats.perfectGames + 1 : stats.perfectGames
      };
      setStats(newStats);
      saveStats(newStats);
      
      // Check achievements
      if (newStats.gamesWon === 1) unlockAchievement('first_win');
      if (difficulty === 'easy' && time <= 30) unlockAchievement('speed_demon');
      if (difficulty === 'medium' && isPerfect) unlockAchievement('perfect_memory');
      if (maxCombo >= 5) unlockAchievement('combo_master');
      if (difficulty === 'hard') unlockAchievement('hard_mode');
      if (updatedThemes.length === Object.keys(CARD_THEMES).length) unlockAchievement('collector');
      if (newStats.gamesPlayed >= 10) unlockAchievement('persistent');
      if (isPerfect) unlockAchievement('flawless');
      if (time < 60) unlockAchievement('speed_runner');
      
      // Update best score
      const scoreKey = `${difficulty}_${theme}`;
      const currentBest = bestScores[scoreKey];
      if (!currentBest || moves < currentBest.moves || (moves === currentBest.moves && time < currentBest.time)) {
        const newBestScores = { ...bestScores, [scoreKey]: { moves, time } };
        setBestScores(newBestScores);
        saveBestScores(newBestScores);
      }
    }
  }, [matchedPairs, gridConfig, gameWon, moves, time, difficulty, theme, soundEnabled, sound, maxCombo, stats, bestScores, unlockAchievement]);

  return (
    <div className="memory-game-wrapper" style={{ background: currentTheme.gradient }}>
      {/* Floating particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: particle.x,
            top: particle.y,
            opacity: particle.life,
            transform: `scale(${particle.life})`
          }}
        >
          {particle.emoji}
        </div>
      ))}

      {/* Achievement notification */}
      {newAchievement && (
        <div className="achievement-popup">
          <div className="achievement-icon">{newAchievement.icon}</div>
          <div className="achievement-info">
            <div className="achievement-title">Achievement Unlocked!</div>
            <div className="achievement-name">{newAchievement.name}</div>
            <div className="achievement-desc">{newAchievement.description}</div>
          </div>
        </div>
      )}

      {/* Toast feedback */}
      {shareFeedback && (
        <div className="toast">{shareFeedback}</div>
      )}

      {/* Confetti */}
      {showConfetti && (
        <div className="confetti-container">
          {[...Array(60)].map((_, i) => (
            <div 
              key={i} 
              className="confetti" 
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                backgroundColor: ['#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181', currentTheme.accent][Math.floor(Math.random() * 6)]
              }}
            />
          ))}
        </div>
      )}
      
      <div className="memory-game-container">
        <header className="game-header">
          <h1 className="game-title">
            <span className="title-icon">🧠</span>
            Memory Quest
            <span className="title-icon">⚡</span>
          </h1>
          
          <div className="controls-row">
            <div className="control-group">
              <label htmlFor="theme">Theme</label>
              <select 
                id="theme" 
                value={theme} 
                onChange={(e) => setTheme(e.target.value)}
                disabled={isRunning}
                style={{ borderColor: currentTheme.accent }}
              >
                {Object.entries(CARD_THEMES).map(([key, t]) => (
                  <option key={key} value={key}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="control-group">
              <label htmlFor="difficulty">Difficulty</label>
              <select 
                id="difficulty" 
                value={difficulty} 
                onChange={(e) => setDifficulty(e.target.value)}
                disabled={isRunning}
                style={{ borderColor: currentTheme.accent }}
              >
                <option value="easy">Easy (2×4)</option>
                <option value="medium">Medium (4×4)</option>
                <option value="hard">Hard (6×6)</option>
              </select>
            </div>
            
            <button 
              className={`icon-btn sound-toggle ${soundEnabled ? 'on' : 'off'}`}
              onClick={() => setSoundEnabled(!soundEnabled)}
              aria-label={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
              style={{ borderColor: currentTheme.accent }}
              title={soundEnabled ? 'Sound On' : 'Sound Off'}
            >
              {soundEnabled ? '🔊' : '🔇'}
            </button>
            
            <button 
              className="icon-btn"
              onClick={() => setShowStats(!showStats)}
              aria-label="Show statistics"
              style={{ borderColor: currentTheme.accent }}
              title="Statistics"
            >
              📊
            </button>
            
            <button 
              className="icon-btn"
              onClick={() => setShowAchievements(!showAchievements)}
              aria-label="Show achievements"
              style={{ borderColor: currentTheme.accent }}
              title={`Achievements (${achievementProgress})`}
            >
              🏆
            </button>
          </div>
        </header>

        {/* Statistics Modal */}
        {showStats && (
          <div className="modal-overlay" onClick={() => setShowStats(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setShowStats(false)} aria-label="Close">×</button>
              <h2>📊 Statistics</h2>
              <div className="stats-grid">
                <div className="stat-item-large">
                  <div className="stat-value-large">{stats.gamesPlayed}</div>
                  <div className="stat-label-large">Games Played</div>
                </div>
                <div className="stat-item-large">
                  <div className="stat-value-large">{stats.gamesWon}</div>
                  <div className="stat-label-large">Games Won</div>
                </div>
                <div className="stat-item-large">
                  <div className="stat-value-large">
                    {stats.gamesPlayed > 0 ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100) : 0}%
                  </div>
                  <div className="stat-label-large">Win Rate</div>
                </div>
                <div className="stat-item-large">
                  <div className="stat-value-large">{stats.bestStreak}</div>
                  <div className="stat-label-large">Best Streak</div>
                </div>
                <div className="stat-item-large">
                  <div className="stat-value-large">
                    {stats.gamesWon > 0 ? Math.round(stats.totalMoves / stats.gamesWon) : 0}
                  </div>
                  <div className="stat-label-large">Avg Moves</div>
                </div>
                <div className="stat-item-large">
                  <div className="stat-value-large">
                    {stats.gamesWon > 0 ? formatTime(Math.round(stats.totalTime / stats.gamesWon)) : '00:00'}
                  </div>
                  <div className="stat-label-large">Avg Time</div>
                </div>
                <div className="stat-item-large">
                  <div className="stat-value-large">
                    {stats.fastestWin ? formatTime(stats.fastestWin) : '—'}
                  </div>
                  <div className="stat-label-large">Fastest Win</div>
                </div>
                <div className="stat-item-large">
                  <div className="stat-value-large">{stats.perfectGames}</div>
                  <div className="stat-label-large">Perfect Games</div>
                </div>
              </div>
              <button 
                className="reset-progress-btn"
                onClick={handleResetProgress}
              >
                ⚠️ Reset All Progress
              </button>
            </div>
          </div>
        )}

        {/* Achievements Modal */}
        {showAchievements && (
          <div className="modal-overlay" onClick={() => setShowAchievements(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setShowAchievements(false)} aria-label="Close">×</button>
              <h2>🏆 Achievements</h2>
              <div className="achievements-grid">
                {ACHIEVEMENTS.map(achievement => {
                  const unlocked = achievements.includes(achievement.id);
                  return (
                    <div 
                      key={achievement.id} 
                      className={`achievement-card ${unlocked ? 'unlocked' : 'locked'} tier-${achievement.tier}`}
                    >
                      <div className="achievement-card-icon">{unlocked ? achievement.icon : '🔒'}</div>
                      <div className="achievement-card-name">{achievement.name}</div>
                      <div className="achievement-card-desc">{achievement.description}</div>
                      {unlocked && <div className="achievement-tier">{achievement.tier}</div>}
                    </div>
                  );
                })}
              </div>
              <div className="achievements-progress">
                {achievements.length} / {ACHIEVEMENTS.length} Unlocked
                {achievements.length === ACHIEVEMENTS.length && ' 🎉'}
              </div>
            </div>
          </div>
        )}
        
        <div className="stats-bar">
          <div className="stat-box">
            <span className="stat-icon">⏱️</span>
            <span className="stat-value">{formatTime(time)}</span>
            <span className="stat-label">Time</span>
          </div>
          
          <div className="stat-box">
            <span className="stat-icon">👆</span>
            <span className="stat-value">{moves}</span>
            <span className="stat-label">Moves</span>
          </div>
          
          <div className="stat-box">
            <span className="stat-icon">🎯</span>
            <span className="stat-value">{accuracy}%</span>
            <span className="stat-label">Accuracy</span>
          </div>
          
          <div className="stat-box">
            <span className="stat-icon">🏆</span>
            <span className="stat-value">{currentBest ? currentBest.moves : '—'}</span>
            <span className="stat-label">Best</span>
          </div>
          
          {comboCount > 1 && (
            <div className="combo-indicator" style={{ background: currentTheme.accent }}>
              🔥 {comboCount}x Combo!
            </div>
          )}
        </div>
        
        <div className="progress-container">
          <div 
            className="progress-bar" 
            style={{ 
              width: `${progress}%`,
              background: currentTheme.accent 
            }}
          />
          <span className="progress-text">{matchedPairs} / {pairs} pairs</span>
        </div>
        
        {gameWon ? (
          <div className="win-screen">
            <div className="win-content">
              <div className="trophy-icon">🏆</div>
              <h2>Victory!</h2>
              <p className="win-stats">
                {difficultyName} • {currentTheme.name} Theme
              </p>
              <div className="win-details">
                <div className="win-stat">
                  <span className="win-stat-value">{moves}</span>
                  <span className="win-stat-label">Moves</span>
                </div>
                <div className="win-stat">
                  <span className="win-stat-value">{formatTime(time)}</span>
                  <span className="win-stat-label">Time</span>
                </div>
                <div className="win-stat">
                  <span className="win-stat-value">{accuracy}%</span>
                  <span className="win-stat-label">Accuracy</span>
                </div>
                {maxCombo > 1 && (
                  <div className="win-stat">
                    <span className="win-stat-value">{maxCombo}x</span>
                    <span className="win-stat-label">Max Combo</span>
                  </div>
                )}
              </div>
              {currentBest && moves === currentBest.moves && time === currentBest.time && (
                <div className="new-record">🌟 New Record! 🌟</div>
              )}
              <div className="share-section">
                <button 
                  className="share-btn"
                  onClick={handleShare}
                  style={{ background: currentTheme.accent }}
                >
                  📣 Share Victory
                </button>
                <button 
                  className="play-again-btn"
                  onClick={resetGame}
                  style={{ background: currentTheme.accent }}
                >
                  🔄 Play Again
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div 
            className={`cards-grid difficulty-${difficulty}`}
            style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
          >
            {cards.map((card, index) => (
              <button
                key={card.id}
                className={`card ${card.isFlipped || card.isMatched ? 'flipped' : ''} ${card.isMatched ? 'matched' : ''} ${card.isMismatched ? 'mismatched' : ''} ${card.matchAnimation ? 'match-animation' : ''}`}
                onClick={(e) => handleCardClick(card.id, e)}
                disabled={disabled || card.isFlipped || card.isMatched}
                style={{ 
                  animationDelay: `${index * 0.025}s`
                }}
                aria-label={`Card ${card.isFlipped || card.isMatched ? `showing ${card.value}` : 'hidden'}`}
              >
                <div className="card-inner">
                  <div className="card-front">
                    <span className="card-pattern">✦</span>
                  </div>
                  <div className="card-back">
                    <span className="card-emoji">{card.value}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
        
        <button 
          className="reset-btn"
          onClick={resetGame}
          style={{ borderColor: currentTheme.accent, color: currentTheme.accent }}
        >
          ↻ New Game
        </button>
      </div>
    </div>
  );
};

export default MemoryGame;
