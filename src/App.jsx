import React, { useState } from 'react';
import Scoreboard from './components/Scoreboard';
import GameCanvas from './components/GameCanvas';
import './App.css';

function App() {
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);

  return (
    <div className="App">
      <Scoreboard player1Score={player1Score} player2Score={player2Score} />
      <GameCanvas setPlayer1Score={setPlayer1Score} setPlayer2Score={setPlayer2Score} />
    </div>
  );
}

export default App;