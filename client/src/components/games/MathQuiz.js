import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Game.css';

const MathQuiz = ({ user }) => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    if (gameStarted && !gameOver && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && gameStarted) {
      endGame();
    }
  }, [timeLeft, gameStarted, gameOver]);

  const generateQuestion = () => {
    const operations = ['+', '-', '*'];
    const op = operations[Math.floor(Math.random() * operations.length)];
    let num1, num2, ans;

    if (op === '*') {
      num1 = Math.floor(Math.random() * 12) + 1;
      num2 = Math.floor(Math.random() * 12) + 1;
      ans = num1 * num2;
    } else if (op === '+') {
      num1 = Math.floor(Math.random() * 50) + 1;
      num2 = Math.floor(Math.random() * 50) + 1;
      ans = num1 + num2;
    } else {
      num1 = Math.floor(Math.random() * 50) + 20;
      num2 = Math.floor(Math.random() * 20) + 1;
      ans = num1 - num2;
    }

    setQuestion(`${num1} ${op} ${num2}`);
    setAnswer(ans);
  };

  const startGame = () => {
    setScore(0);
    setRound(0);
    setTimeLeft(30);
    setGameOver(false);
    setGameStarted(true);
    setUserAnswer('');
    generateQuestion();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (parseInt(userAnswer) === answer) {
      setScore(score + 10);
      setRound(round + 1);
      setTimeLeft(timeLeft + 2);
    }
    
    setUserAnswer('');
    generateQuestion();
  };

  const endGame = () => {
    setGameOver(true);
    submitScore(score);
  };

  const submitScore = async (finalScore) => {
    if (!user) return;
    
    try {
      await axios.post('/api/scores', {
        userId: user.id,
        username: user.username,
        game: 'math',
        score: finalScore
      });
    } catch (error) {
      console.error('Error submitting score:', error);
    }
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>Math Quiz</h1>
        <div className="game-info">
          <div>Score: {score}</div>
          {gameStarted && !gameOver && <div>Time: {timeLeft}s</div>}
        </div>
      </div>

      {!gameStarted && (
        <div className="game-start">
          <p>Solve as many problems as you can in 30 seconds!</p>
          <button onClick={startGame} className="start-button">Start Game</button>
        </div>
      )}

      {gameStarted && !gameOver && (
        <div className="math-game">
          <div className="math-question">{question} = ?</div>
          
          <form onSubmit={handleSubmit} className="math-form">
            <input
              type="number"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Your answer"
              className="math-input"
              autoFocus
            />
            <button type="submit" className="guess-button">Submit</button>
          </form>

          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(timeLeft / 30) * 100}%` }}
            ></div>
          </div>
        </div>
      )}

      {gameOver && (
        <div className="game-over">
          <h2>Time's Up!</h2>
          <p>Correct Answers: {round}</p>
          <p>Final Score: {score}</p>
          {!user && <p>Login to save your score!</p>}
          <button onClick={startGame} className="restart-button">Play Again</button>
        </div>
      )}
    </div>
  );
};

export default MathQuiz;
