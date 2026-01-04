import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Game.css';

const GuessNumber = ({ user }) => {
  const [targetNumber, setTargetNumber] = useState(0);
  const [guess, setGuess] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [bestScore, setBestScore] = useState(null);

  const startGame = () => {
    const number = Math.floor(Math.random() * 100) + 1;
    setTargetNumber(number);
    setGuess('');
    setAttempts(0);
    setMessage('');
    setGameOver(false);
    setGameStarted(true);
  };

  const handleGuess = () => {
    if (!guess || isNaN(guess)) return;

    const guessNum = parseInt(guess);
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (guessNum === targetNumber) {
      setMessage('You got it!');
      setGameOver(true);
      const score = Math.max(100 - (newAttempts * 5), 10);
      if (!bestScore || score > bestScore) {
        setBestScore(score);
      }
      submitScore(score);
    } else if (guessNum < targetNumber) {
      setMessage('Higher!');
    } else {
      setMessage('Lower!');
    }
    setGuess('');
  };

  const submitScore = async (score) => {
    if (!user) return;
    
    try {
      await axios.post('/api/scores', {
        userId: user.id,
        username: user.username,
        game: 'guess',
        score: score
      });
    } catch (error) {
      console.error('Error submitting score:', error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !gameOver) {
      handleGuess();
    }
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>Guess the Number</h1>
        <div className="game-info">
          <div>Attempts: {attempts}</div>
          {bestScore && <div>Best Score: {bestScore}</div>}
        </div>
      </div>

      {!gameStarted && (
        <div className="game-start">
          <p>I'm thinking of a number between 1 and 100. Can you guess it?</p>
          <button onClick={startGame} className="start-button">Start Game</button>
        </div>
      )}

      {gameStarted && !gameOver && (
        <div className="guess-game">
          <div className="guess-message">{message || 'Take a guess...'}</div>
          <div className="guess-input-container">
            <input
              type="number"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter number 1-100"
              className="guess-input"
              min="1"
              max="100"
              autoFocus
            />
            <button onClick={handleGuess} className="guess-button">Guess</button>
          </div>
        </div>
      )}

      {gameOver && (
        <div className="game-over">
          <h2>Nice work!</h2>
          <p>You found {targetNumber} in {attempts} attempts</p>
          <p>Score: {Math.max(100 - (attempts * 5), 10)}</p>
          {!user && <p>Login to save your score!</p>}
          <button onClick={startGame} className="restart-button">Play Again</button>
        </div>
      )}
    </div>
  );
};

export default GuessNumber;
