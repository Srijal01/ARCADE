import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Game.css';

const TicTacToe = ({ user }) => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState({ wins: 0, losses: 0, draws: 0 });

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6] // diagonals
    ];

    for (let line of lines) {
      const [a, b, c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const getComputerMove = (squares) => {
    // Simple AI: Try to win, then block, then random
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    // Try to win
    for (let line of lines) {
      const [a, b, c] = line;
      if (squares[a] === 'O' && squares[b] === 'O' && !squares[c]) return c;
      if (squares[a] === 'O' && squares[c] === 'O' && !squares[b]) return b;
      if (squares[b] === 'O' && squares[c] === 'O' && !squares[a]) return a;
    }

    // Try to block
    for (let line of lines) {
      const [a, b, c] = line;
      if (squares[a] === 'X' && squares[b] === 'X' && !squares[c]) return c;
      if (squares[a] === 'X' && squares[c] === 'X' && !squares[b]) return b;
      if (squares[b] === 'X' && squares[c] === 'X' && !squares[a]) return a;
    }

    // Take center
    if (!squares[4]) return 4;

    // Take random available
    const available = squares.map((val, idx) => val === null ? idx : null).filter(val => val !== null);
    return available[Math.floor(Math.random() * available.length)];
  };

  useEffect(() => {
    if (!isXNext && !gameOver && !winner) {
      const timer = setTimeout(() => {
        const move = getComputerMove(board);
        if (move !== undefined) {
          handleClick(move);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isXNext, gameOver, winner, board]);

  useEffect(() => {
    const win = calculateWinner(board);
    if (win) {
      setWinner(win);
      setGameOver(true);
      if (win === 'X') {
        setScore(prev => ({ ...prev, wins: prev.wins + 1 }));
        submitScore(1);
      } else {
        setScore(prev => ({ ...prev, losses: prev.losses + 1 }));
      }
    } else if (board.every(square => square !== null)) {
      setGameOver(true);
      setScore(prev => ({ ...prev, draws: prev.draws + 1 }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board]);

  const submitScore = async (points) => {
    if (!user) return;
    
    try {
      await axios.post('/api/scores', {
        userId: user.id,
        username: user.username,
        game: 'tictactoe',
        score: points
      });
    } catch (error) {
      console.error('Error submitting score:', error);
    }
  };

  const handleClick = (index) => {
    if (board[index] || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setGameOver(false);
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>Tic-Tac-Toe</h1>
        <div className="game-info">
          <div>Wins: {score.wins}</div>
          <div>Losses: {score.losses}</div>
          <div>Draws: {score.draws}</div>
        </div>
      </div>

      <div className="tictactoe-status">
        {gameOver ? (
          winner ? `${winner === 'X' ? 'You won!' : 'Computer wins'}` : "Draw!"
        ) : (
          `${isXNext ? 'Your turn' : 'Computer thinking...'}`
        )}
      </div>

      <div className="tictactoe-board">
        {board.map((value, index) => (
          <button
            key={index}
            className="tictactoe-cell"
            onClick={() => handleClick(index)}
            disabled={!isXNext || gameOver}
          >
            {value}
          </button>
        ))}
      </div>

      <button onClick={resetGame} className="restart-button">New Game</button>
    </div>
  );
};

export default TicTacToe;
