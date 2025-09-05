import React, { useRef, useEffect } from 'react';
import Ball from '../logic/Ball';
import Paddle from '../logic/Paddle';

const GameCanvas = ({ setPlayer1Score, setPlayer2Score }) => {
  const canvasRef = useRef(null);
  const keysPressed = useRef({});

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    const ball = new Ball(canvasWidth / 2, canvasHeight / 2, 10, 5, 5);
    const player1 = new Paddle(10, canvasHeight / 2 - 50, 20, 100, 10);
    const player2 = new Paddle(canvasWidth - 30, canvasHeight / 2 - 50, 20, 100, 10);

    const handleKeyDown = (event) => {
      keysPressed.current[event.key] = true;
    };

    const handleKeyUp = (event) => {
      keysPressed.current[event.key] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const gameLoop = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      // Move paddles
      if (keysPressed.current['w']) {
        player1.moveUp();
      }
      if (keysPressed.current['s']) {
        player1.moveDown();
      }
      if (keysPressed.current['ArrowUp']) {
        player2.moveUp();
      }
      if (keysPressed.current['ArrowDown']) {
        player2.moveDown();
      }

      // Move ball
      ball.move();

      // Check collisions
      ball.checkCollision(player1);
      ball.checkCollision(player2);

      // Check wall collisions
      if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvasHeight) {
        ball.dy = -ball.dy;
      }

      // Check for score
      if (ball.x - ball.radius < 0) {
        setPlayer2Score((prevScore) => prevScore + 1);
        ball.reset(canvasWidth / 2, canvasHeight / 2);
      } else if (ball.x + ball.radius > canvasWidth) {
        setPlayer1Score((prevScore) => prevScore + 1);
        ball.reset(canvasWidth / 2, canvasHeight / 2);
      }
      
      // Draw elements
      ball.draw(ctx);
      player1.draw(ctx);
      player2.draw(ctx);

      requestAnimationFrame(gameLoop);
    };

    gameLoop();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [setPlayer1Score, setPlayer2Score]);

  return <canvas ref={canvasRef} width="800" height="600" style={{ backgroundColor: '#000' }} />;
};

export default GameCanvas;