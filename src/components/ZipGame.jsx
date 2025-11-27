import React, { useMemo, useState, useCallback, useEffect } from 'react';
import './ZipGame.css';
import { zipLevels } from '../features/zip/levels';

const getKey = (row, col) => `${row}-${col}`;

const ZipGame = () => {
  const level = zipLevels[0];
  const totalCells = level.size * level.size;

  const [path, setPath] = useState([level.solution[0]]);
  const [visited, setVisited] = useState(() => new Set([getKey(...level.solution[0])]));
  const [status, setStatus] = useState('playing'); // playing | won
  const [hintCell, setHintCell] = useState(null);
  const [errorCell, setErrorCell] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const numberedLookup = useMemo(() => {
    const entries = Object.entries(level.numberedCells || {});
    return entries.reduce((acc, [num, coords]) => {
      acc[getKey(...coords)] = Number(num);
      return acc;
    }, {});
  }, [level.numberedCells]);

  const currentIndex = path.length - 1;
  const nextIndex = path.length;
  const nextSolutionCell = level.solution[nextIndex];

  const isAdjacent = useCallback((a, b) => {
    const [r1, c1] = a;
    const [r2, c2] = b;
    return Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;
  }, []);

  const handleCellClick = useCallback((row, col) => {
    if (status === 'won') return;
    const key = getKey(row, col);
    if (visited.has(key)) return;

    const last = path[path.length - 1];
    const candidate = [row, col];

    // Only allow orthogonally adjacent moves; ignore invalid ones without error.
    if (!isAdjacent(last, candidate)) {
      return;
    }

    const newPath = [...path, candidate];
    const newVisited = new Set(visited);
    newVisited.add(key);

    setPath(newPath);
    setVisited(newVisited);
    setHintCell(null);
    setErrorCell(null);

    if (newPath.length === totalCells) {
      setStatus('won');
    }
  }, [status, visited, path, isAdjacent, totalCells]);

  const handleUndo = useCallback(() => {
    if (path.length <= 1 || status === 'won') return;
    const newPath = path.slice(0, -1);
    const newVisited = new Set(newPath.map(coords => getKey(...coords)));
    setPath(newPath);
    setVisited(newVisited);
    setStatus('playing');
  }, [path, status]);

  const handleHint = useCallback(() => {
    if (status === 'won') return;
    setHintCell(nextSolutionCell || null);
  }, [nextSolutionCell, status]);

  const handleReset = useCallback(() => {
    setPath([level.solution[0]]);
    setVisited(new Set([getKey(...level.solution[0])]));
    setStatus('playing');
    setHintCell(null);
    setErrorCell(null);
  }, [level.solution]);

  const progress = Math.round((path.length / totalCells) * 100);
  const remaining = totalCells - path.length;

  useEffect(() => {
    if (status !== 'won') return;
    setHintCell(null);
    setErrorCell(null);

    const timeout = setTimeout(() => {
      // Automatically reset (scatter) for a fresh round
      setPath([level.solution[0]]);
      setVisited(new Set([getKey(...level.solution[0])]));
      setStatus('playing');
      setHintCell(null);
      setErrorCell(null);
      setIsDragging(false);
    }, 1500);

    return () => clearTimeout(timeout);
  }, [status, level.solution]);

  const handleDragStart = useCallback(
    (row, col, event) => {
      if (status !== 'playing') return;
      if (!event) return;

      // For mouse, only react to primary button; for touch/pen we accept all.
      if (event.pointerType === 'mouse' && event.button !== 0) {
        return;
      }

      // Prevent scrolling on touch while drawing.
      if (event.cancelable) {
        event.preventDefault();
      }

      const last = path[path.length - 1];
      if (last[0] === row && last[1] === col) {
        setIsDragging(true);
      }
    },
    [status, path]
  );

  const handleDragEnter = useCallback(
    (row, col) => {
      if (!isDragging) return;
      handleCellClick(row, col);
    },
    [isDragging, handleCellClick]
  );

  const endDrag = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <div className="zip-wrapper">
      <header className="zip-hero">
        <div className="zip-badge">Zip</div>
        <div className="zip-title">Complete the path.</div>
        <p className="zip-subtitle">A calming path puzzle. Fill every cell.</p>
        <div className="zip-cta-row">
          <button className="zip-cta" onClick={handleReset}>Restart</button>
          <button className="zip-cta ghost" onClick={handleHint}>Hint</button>
        </div>
      </header>

      <section className="zip-board-card">
        <div className="zip-top-row">
          <div className="zip-stat">
            <span className="zip-stat-label">Progress</span>
            <span className="zip-stat-value">{progress}%</span>
          </div>
          <div className="zip-stat">
            <span className="zip-stat-label">Cells Left</span>
            <span className="zip-stat-value">{remaining}</span>
          </div>
          <div className={`zip-pill ${status === 'won' ? 'success' : ''}`}>
            {status === 'won' ? 'Completed' : 'In progress'}
          </div>
        </div>

        <div
          className="zip-grid"
          style={{
            gridTemplateColumns: `repeat(${level.size}, 1fr)`,
            gridTemplateRows: `repeat(${level.size}, 1fr)`,
          }}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onPointerCancel={endDrag}
        >
          {Array.from({ length: level.size }).map((_, row) =>
            Array.from({ length: level.size }).map((__, col) => {
              const key = getKey(row, col);
              const isInPath = visited.has(key);
              const isCurrent = path[currentIndex][0] === row && path[currentIndex][1] === col;
              const number = numberedLookup[key];
              const isHint = hintCell && hintCell[0] === row && hintCell[1] === col;
              const isError = errorCell && errorCell[0] === row && errorCell[1] === col;

              return (
                <button
                  key={key}
                  className={[
                    'zip-cell',
                    isInPath ? 'filled' : '',
                    isCurrent ? 'current' : '',
                    number ? 'numbered' : '',
                    isHint ? 'hint' : '',
                    isError ? 'error' : '',
                  ].join(' ').trim()}
                  onPointerDown={(e) => handleDragStart(row, col, e)}
                  onPointerEnter={() => handleDragEnter(row, col)}
                  onClick={() => handleCellClick(row, col)}
                  aria-label={`Cell ${row + 1},${col + 1}${number ? ` with number ${number}` : ''}`}
                >
                  {number && <span className="zip-number">{number}</span>}
                </button>
              );
            })
          )}
        </div>

        <div className="zip-actions">
          <button className="zip-secondary" onClick={handleUndo} disabled={path.length <= 1 || status === 'won'}>
            Undo
          </button>
          <button className="zip-primary" onClick={handleHint} disabled={status === 'won'}>
            Hint
          </button>
        </div>

        {status === 'won' && (
          <div className="zip-win">
            <div className="zip-win-title">Nice work!</div>
            <div className="zip-win-subtitle">You filled every cell.</div>
            <button className="zip-primary" onClick={handleReset}>Play again</button>
          </div>
        )}
      </section>

      <section className="zip-howto">
        <div className="zip-howto-title">How to play</div>
        <ul className="zip-steps">
          <li>Start from 1 and draw a path through the grid.</li>
          <li>Move one cell at a time (no diagonals).</li>
          <li>Try to pass through 2, 3, 4, 5, 6 as you explore.</li>
          <li>Use Hint if you’re stuck. Undo to backtrack.</li>
        </ul>
      </section>
    </div>
  );
};

export default ZipGame;
