import React, { useState } from 'react';
import axios from 'axios';
import './Game.css';

const WordScramble = ({ user }) => {
  const [currentWord, setCurrentWord] = useState('');
  const [scrambled, setScrambled] = useState('');
  const [guess, setGuess] = useState('');
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [message, setMessage] = useState('');

  const words = [
    'react', 'javascript', 'python', 'coding', 'developer',
    'computer', 'keyboard', 'program', 'function', 'variable',
    'array', 'string', 'number', 'boolean', 'object'
  ];

  const scrambleWord = (word) => {
    return word.split('').sort(() => Math.random() - 0.5).join('');
  };

  const startGame = () => {
    setScore(0);
    setRound(0);
    setGameOver(false);
    setGameStarted(true);
    nextRound();
  };

  const nextRound = () => {
    const word = words[Math.floor(Math.random() * words.length)];
    setCurrentWord(word);
    setScrambled(scrambleWord(word));
    setGuess('');
    setMessage('');
    setRound(prev => prev + 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (guess.toLowerCase() === currentWord.toLowerCase()) {
      const points = currentWord.length * 10;
      setScore(score + points);
      setMessage('Correct!');
      
      if (round >= 10) {
        setGameOver(true);
        submitScore(score + points);
      } else {
        setTimeout(nextRound, 1500);
      }
    } else {
      setMessage('Wrong! Try again');
      setGuess('');
    }
  };

  const skipWord = () => {
    if (round >= 10) {
      setGameOver(true);
      submitScore(score);
    } else {
      nextRound();
    }
  };

  const submitScore = async (finalScore) => {
    if (!user) return;
    
    try {
      await axios.post('/api/scores', {
        userId: user.id,
        username: user.username,
        game: 'scramble',
        score: finalScore
      });
    } catch (error) {
      console.error('Error submitting score:', error);
    }
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>Word Scramble</h1>
        <div className="game-info">
          <div>Round: {round}/10</div>
          <div>Score: {score}</div>
        </div>
      </div>

      {!gameStarted && (
        <div className="game-start">
          <p>Unscramble 10 words as fast as you can!</p>
          <button onClick={startGame} className="start-button">Start Game</button>
        </div>
      )}

      {gameStarted && !gameOver && (
        <div className="scramble-game">
          <div className="scrambled-word">{scrambled}</div>
          
          {message && <div className={`scramble-message ${message === 'Correct!' ? 'correct' : 'wrong'}`}>{message}</div>}
          
          <form onSubmit={handleSubmit} className="scramble-form">
            <input
              type="text"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Type your answer"
              className="scramble-input"
              autoFocus
            />
            <div className="scramble-buttons">
              <button type="submit" className="guess-button">Submit</button>
              <button type="button" onClick={skipWord} className="skip-button">Skip</button>
            </div>
          </form>
        </div>
      )}

      {gameOver && (
        <div className="game-over">
          <h2>Game Complete!</h2>
          <p>Final Score: {score}</p>
          {!user && <p>Login to save your score!</p>}
          <button onClick={startGame} className="restart-button">Play Again</button>
        </div>
      )}
    </div>
  );
};

export default WordScramble;
