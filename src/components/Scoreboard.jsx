import React from 'react';

function Scoreboard({ player1Score, player2Score }) {
  return (
    <div>
      <h2>Scoreboard</h2>
      <div>
        <span>Jugador 1: {player1Score}</span>
        <span style={{ margin: '0 20px' }}>|</span>
        <span>Jugador 2: {player2Score}</span>
      </div>
    </div>
  );
}

export default Scoreboard;