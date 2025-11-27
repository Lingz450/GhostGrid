// Level definitions for the Zip-style path game.
// The solution path is used for hints and auto-reset,
// but players are free to explore any valid path.

export const zipLevels = [
  {
    id: 'zip-1',
    name: 'Intro Loop',
    size: 6,
    // Sample solution covering every cell once (snake pattern)
    solution: [
      [0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 5], [1, 4], [1, 3], [1, 2], [1, 1], [1, 0],
      [2, 0], [2, 1], [2, 2], [2, 3], [2, 4], [2, 5],
      [3, 5], [3, 4], [3, 3], [3, 2], [3, 1], [3, 0],
      [4, 0], [4, 1], [4, 2], [4, 3], [4, 4], [4, 5],
      [5, 5], [5, 4], [5, 3], [5, 2], [5, 1], [5, 0],
    ],
    // Fixed numbered checkpoints from 1–6
    numberedCells: {
      1: [0, 0],
      2: [0, 5],
      3: [2, 2],
      4: [3, 5],
      5: [5, 2],
      6: [5, 0],
    },
  },
];
