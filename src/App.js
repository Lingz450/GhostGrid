import React, { useState } from 'react';
import MemoryGame from './components/MemoryGame';
import ZipGame from './components/ZipGame';
import './App.css';

const App = () => {
  const [activeGame, setActiveGame] = useState('memory');

  return (
    <div className="App">
      <nav className="app-nav">
        <div className="brand">Memory Quest</div>
        <div className="game-switch">
          <button
            className={activeGame === 'memory' ? 'active' : ''}
            onClick={() => setActiveGame('memory')}
          >
            Memory
          </button>
          <button
            className={activeGame === 'zip' ? 'active' : ''}
            onClick={() => setActiveGame('zip')}
          >
            Zip Path
          </button>
        </div>
      </nav>

      <main className="app-content">
        {activeGame === 'memory' ? <MemoryGame /> : <ZipGame />}
      </main>
    </div>
  );
};

export default App;
