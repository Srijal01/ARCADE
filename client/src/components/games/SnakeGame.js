import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import './Game.css';

const SnakeGame = ({ user }) => {
  const [snake, setSnake] = useState([[10, 10]]);
  const [food, setFood] = useState([15, 15]);
  const [direction, setDirection] = useState('RIGHT');
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [highScore, setHighScore] = useState(0);

  const gridSize = 20;

  const generateFood = useCallback(() => {
    const newFood = [
      Math.floor(Math.random() * gridSize),
      Math.floor(Math.random() * gridSize)
    ];
    setFood(newFood);
  }, []);

  const moveSnake = useCallback(() => {
    if (gameOver || !gameStarted) return;

    setSnake(prevSnake => {
      const newSnake = [...prevSnake];
      const head = [...newSnake[0]];

      switch (direction) {
        case 'UP': head[1] -= 1; break;
        case 'DOWN': head[1] += 1; break;
        case 'LEFT': head[0] -= 1; break;
        case 'RIGHT': head[0] += 1; break;
        default: break;
      }

      // Check wall collision
      if (head[0] < 0 || head[0] >= gridSize || head[1] < 0 || head[1] >= gridSize) {
        setGameOver(true);
        return prevSnake;
      }

      // Check self collision
      if (newSnake.some(segment => segment[0] === head[0] && segment[1] === head[1])) {
        setGameOver(true);
        return prevSnake;
      }

      newSnake.unshift(head);

      // Check food collision
      if (head[0] === food[0] && head[1] === food[1]) {
        setScore(prev => prev + 10);
        generateFood();
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, gameStarted, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!gameStarted) return;
      
      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
          if (direction !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
          if (direction !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
          if (direction !== 'LEFT') setDirection('RIGHT');
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction, gameStarted]);

  useEffect(() => {
    const gameLoop = setInterval(moveSnake, 150);
    return () => clearInterval(gameLoop);
  }, [moveSnake]);

  useEffect(() => {
    if (gameOver && score > 0 && user) {
      submitScore();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameOver]);

  const submitScore = async () => {
    if (!user) return;
    
    try {
      await axios.post('/api/scores', {
        userId: user.id,
        username: user.username,
        game: 'snake',
        score: score
      });
      if (score > highScore) {
        setHighScore(score);
      }
    } catch (error) {
      console.error('Error submitting score:', error);
    }
  };

  const startGame = () => {
    setSnake([[10, 10]]);
    setFood([15, 15]);
    setDirection('RIGHT');
    setGameOver(false);
    setScore(0);
    setGameStarted(true);
  };

  const resetGame = () => {
    startGame();
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>Snake</h1>
        <div className="game-info">
          <div className="score-display">Score: {score}</div>
          {highScore > 0 && <div className="high-score">High Score: {highScore}</div>}
        </div>
      </div>

      {!gameStarted && (
        <div className="game-start">
          <p>Arrow keys to move. Try not to hit yourself.</p>
          <button onClick={startGame} className="start-button">Start Game</button>
        </div>
      )}

      {gameStarted && (
        <div className="game-board" style={{
          gridTemplateColumns: `repeat(${gridSize}, 20px)`,
          gridTemplateRows: `repeat(${gridSize}, 20px)`
        }}>
          {Array.from({ length: gridSize * gridSize }).map((_, index) => {
            const x = index % gridSize;
            const y = Math.floor(index / gridSize);
            const isSnake = snake.some(segment => segment[0] === x && segment[1] === y);
            const isHead = snake[0][0] === x && snake[0][1] === y;
            const isFood = food[0] === x && food[1] === y;

            return (
              <div
                key={index}
                className={`cell ${isSnake ? 'snake' : ''} ${isHead ? 'head' : ''} ${isFood ? 'food' : ''}`}
              />
            );
          })}
        </div>
      )}

      {gameOver && (
        <div className="game-over">
          <h2>Game Over!</h2>
          <p>Final Score: {score}</p>
          {!user && <p>Login to save your score!</p>}
          <button onClick={resetGame} className="restart-button">Play Again</button>
        </div>
      )}
    </div>
  );
};

export default SnakeGame;
