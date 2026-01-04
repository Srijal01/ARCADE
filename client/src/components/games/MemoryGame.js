import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Game.css';

const MemoryGame = ({ user }) => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const emojis = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

  const initializeGame = () => {
    const shuffledCards = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji, isFlipped: false }));
    
    setCards(shuffledCards);
    setFlipped([]);
    setSolved([]);
    setMoves(0);
    setGameStarted(true);
    setGameOver(false);
  };

  useEffect(() => {
    if (flipped.length === 2) {
      const [first, second] = flipped;
      if (cards[first].emoji === cards[second].emoji) {
        setSolved([...solved, cards[first].emoji]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
      setMoves(moves + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flipped]);

  useEffect(() => {
    if (solved.length === emojis.length && gameStarted) {
      setGameOver(true);
      submitScore();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [solved, gameStarted]);

  const submitScore = async () => {
    if (!user) return;
    
    const score = Math.max(1000 - (moves * 10), 100);
    
    try {
      await axios.post('/api/scores', {
        userId: user.id,
        username: user.username,
        game: 'memory',
        score: score
      });
    } catch (error) {
      console.error('Error submitting score:', error);
    }
  };

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || solved.includes(cards[index].emoji)) {
      return;
    }
    setFlipped([...flipped, index]);
  };

  const isCardFlipped = (index) => {
    return flipped.includes(index) || solved.includes(cards[index].emoji);
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>Memory Match</h1>
        <div className="game-info">
          <div>Moves: {moves}</div>
          <div>Pairs Found: {solved.length}/{emojis.length}</div>
        </div>
      </div>

      {!gameStarted && (
        <div className="game-start">
          <p>Find all the pairs. Fewer moves = higher score!</p>
          <button onClick={initializeGame} className="start-button">Start Game</button>
        </div>
      )}

      {gameStarted && (
        <div className="memory-grid">
          {cards.map((card, index) => (
            <div
              key={card.id}
              className={`memory-card ${isCardFlipped(index) ? 'flipped' : ''}`}
              onClick={() => handleCardClick(index)}
            >
              <div className="card-front">?</div>
              <div className="card-back">{card.emoji}</div>
            </div>
          ))}
        </div>
      )}

      {gameOver && (
        <div className="game-over">
          <h2>Nice!</h2>
          <p>Completed in {moves} moves</p>
          <p>Score: {Math.max(1000 - (moves * 10), 100)}</p>
          {!user && <p>Login to save your score!</p>}
          <button onClick={initializeGame} className="restart-button">Play Again</button>
        </div>
      )}
    </div>
  );
};

export default MemoryGame;
