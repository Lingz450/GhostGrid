export const DEFAULT_STATS = {
  gamesPlayed: 0,
  gamesWon: 0,
  totalMoves: 0,
  totalTime: 0,
  themesPlayed: [],
  bestStreak: 0,
  currentStreak: 0,
  fastestWin: null,
  perfectGames: 0,
};

const STATS_KEY = 'memoryGameStatsV3';
const BEST_SCORES_KEY = 'memoryGameBestScoresV3';
const ACHIEVEMENTS_KEY = 'memoryGameAchievementsV2';

export const hydrateStats = rawStats => ({
  ...DEFAULT_STATS,
  ...rawStats,
  themesPlayed: Array.isArray(rawStats?.themesPlayed) ? rawStats.themesPlayed : [],
});

export const loadStats = () => {
  try {
    if (typeof window === 'undefined') return DEFAULT_STATS;
    const saved = window.localStorage.getItem(STATS_KEY);
    return saved ? hydrateStats(JSON.parse(saved)) : DEFAULT_STATS;
  } catch {
    return DEFAULT_STATS;
  }
};

export const saveStats = stats => {
  try {
    window.localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Failed to save stats:', e);
  }
};

export const loadBestScores = () => {
  try {
    const saved = window.localStorage.getItem(BEST_SCORES_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
};

export const saveBestScores = bestScores => {
  try {
    window.localStorage.setItem(BEST_SCORES_KEY, JSON.stringify(bestScores));
  } catch {
    // ignore
  }
};

export const loadAchievements = () => {
  try {
    const saved = window.localStorage.getItem(ACHIEVEMENTS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export const saveAchievements = achievements => {
  try {
    window.localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievements));
  } catch {
    // ignore
  }
};

export const resetAllProgress = () => {
  try {
    window.localStorage.removeItem(STATS_KEY);
    window.localStorage.removeItem(ACHIEVEMENTS_KEY);
    window.localStorage.removeItem(BEST_SCORES_KEY);
  } catch {
    // ignore
  }
};

