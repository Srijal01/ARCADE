import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Game.css';

const Hangman = ({ user }) => {
  const [word, setWord] = useState('');
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [score, setScore] = useState(0);

  const words = [
    'javascript', 'python', 'programming', 'developer', 'computer',
    'keyboard', 'algorithm', 'function', 'variable', 'database',
    'network', 'browser', 'terminal', 'repository', 'debugging',
    'interface', 'framework', 'library', 'software', 'hardware'
  ];

  const maxWrong = 6;

  const startGame = () => {
    const randomWord = words[Math.floor(Math.random() * words.length)].toLowerCase();
    setWord(randomWord);
    setGuessedLetters([]);
    setWrongGuesses(0);
    setGameOver(false);
    setWon(false);
    setGameStarted(true);
  };

  const handleGuess = (letter) => {
    if (guessedLetters.includes(letter) || gameOver) return;

    const newGuessed = [...guessedLetters, letter];
    setGuessedLetters(newGuessed);

    if (!word.includes(letter)) {
      const newWrong = wrongGuesses + 1;
      setWrongGuesses(newWrong);
      
      if (newWrong >= maxWrong) {
        setGameOver(true);
        setWon(false);
      }
    } else {
      const isWon = word.split('').every(char => newGuessed.includes(char));
      if (isWon) {
        setGameOver(true);
        setWon(true);
        const points = (maxWrong - wrongGuesses) * 20;
        setScore(points);
        submitScore(points);
      }
    }
  };

  const submitScore = async (points) => {
    if (!user) return;
    
    try {
      await axios.post('/api/scores', {
        userId: user.id,
        username: user.username,
        game: 'hangman',
        score: points
      });
    } catch (error) {
      console.error('Error submitting score:', error);
    }
  };

  const displayWord = () => {
    return word.split('').map(letter => 
      guessedLetters.includes(letter) ? letter : '_'
    ).join(' ');
  };

  const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>Hangman</h1>
        <div className="game-info">
          <div>Wrong: {wrongGuesses}/{maxWrong}</div>
        </div>
      </div>

      {!gameStarted && (
        <div className="game-start">
          <p>Guess the word before running out of tries!</p>
          <button onClick={startGame} className="start-button">Start Game</button>
        </div>
      )}

      {gameStarted && !gameOver && (
        <div className="hangman-game">
          <div className="hangman-drawing">
            <svg width="200" height="250" viewBox="0 0 200 250">
              <line x1="10" y1="240" x2="190" y2="240" stroke="#e94560" strokeWidth="4"/>
              <line x1="50" y1="240" x2="50" y2="20" stroke="#e94560" strokeWidth="4"/>
              <line x1="50" y1="20" x2="130" y2="20" stroke="#e94560" strokeWidth="4"/>
              <line x1="130" y1="20" x2="130" y2="50" stroke="#e94560" strokeWidth="4"/>
              
              {wrongGuesses > 0 && <circle cx="130" cy="70" r="20" stroke="#ffa500" strokeWidth="4" fill="none"/>}
              {wrongGuesses > 1 && <line x1="130" y1="90" x2="130" y2="150" stroke="#ffa500" strokeWidth="4"/>}
              {wrongGuesses > 2 && <line x1="130" y1="110" x2="110" y2="130" stroke="#ffa500" strokeWidth="4"/>}
              {wrongGuesses > 3 && <line x1="130" y1="110" x2="150" y2="130" stroke="#ffa500" strokeWidth="4"/>}
              {wrongGuesses > 4 && <line x1="130" y1="150" x2="110" y2="190" stroke="#ffa500" strokeWidth="4"/>}
              {wrongGuesses > 5 && <line x1="130" y1="150" x2="150" y2="190" stroke="#ffa500" strokeWidth="4"/>}
            </svg>
          </div>

          <div className="hangman-word">{displayWord()}</div>

          <div className="hangman-keyboard">
            {alphabet.map(letter => (
              <button
                key={letter}
                onClick={() => handleGuess(letter)}
                disabled={guessedLetters.includes(letter)}
                className={`letter-button ${guessedLetters.includes(letter) ? 'used' : ''}`}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>
      )}

      {gameOver && (
        <div className="game-over">
          <h2>{won ? 'You Won!' : 'Game Over'}</h2>
          <p>The word was: <strong>{word}</strong></p>
          {won && <p>Score: {score}</p>}
          {!user && <p>Login to save your score!</p>}
          <button onClick={startGame} className="restart-button">Play Again</button>
        </div>
      )}
    </div>
  );
};

export default Hangman;
