import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Leaderboard.css';

const Leaderboard = () => {
  const [scores, setScores] = useState([]);
  const [selectedGame, setSelectedGame] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchScores();
  }, [selectedGame]);

  const fetchScores = async () => {
    try {
      setLoading(true);
      const url = selectedGame === 'all' 
        ? '/api/scores' 
        : `/api/scores/${selectedGame}`;
      const response = await axios.get(url);
      setScores(response.data);
    } catch (error) {
      console.error('Error fetching scores:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="leaderboard-container">
      <h1>High Scores</h1>
      
      <div className="filter-buttons">
        <button 
          className={selectedGame === 'all' ? 'active' : ''}
          onClick={() => setSelectedGame('all')}
        >
          All Games
        </button>
        <button 
          className={selectedGame === 'snake' ? 'active' : ''}
          onClick={() => setSelectedGame('snake')}
        >
          Snake
        </button>
        <button 
          className={selectedGame === 'tictactoe' ? 'active' : ''}
          onClick={() => setSelectedGame('tictactoe')}
        >
          Tic-Tac-Toe
        </button>
        <button 
          className={selectedGame === 'memory' ? 'active' : ''}
          onClick={() => setSelectedGame('memory')}
        >
          Memory
        </button>
        <button 
          className={selectedGame === 'hangman' ? 'active' : ''}
          onClick={() => setSelectedGame('hangman')}
        >
          Hangman
        </button>
        <button 
          className={selectedGame === 'scramble' ? 'active' : ''}
          onClick={() => setSelectedGame('scramble')}
        >
          Scramble
        </button>
        <button 
          className={selectedGame === 'math' ? 'active' : ''}
          onClick={() => setSelectedGame('math')}
        >
          Math
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading scores...</div>
      ) : (
        <div className="scores-table">
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Player</th>
                <th>Game</th>
                <th>Score</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {scores.length === 0 ? (
                <tr>
                  <td colSpan="5" className="no-scores">No scores yet. Be the first to play!</td>
                </tr>
              ) : (
                scores.map((score, index) => (
                  <tr key={score.id}>
                    <td className="rank">
                      {index === 0 && '1st'}
                      {index === 1 && '2nd'}
                      {index === 2 && '3rd'}
                      {index > 2 && `${index + 1}`}
                    </td>
                    <td>{score.username}</td>
                    <td className="game-name">{score.game}</td>
                    <td className="score-value">{score.score}</td>
                    <td>{new Date(score.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
