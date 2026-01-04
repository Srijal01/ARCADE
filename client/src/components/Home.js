import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = ({ user }) => {
  const games = [
    {
      id: 'snake',
      name: 'Snake',
      description: 'You know this one. Eat stuff, don\'t crash.',
      image: '/images/snake.svg',
      path: '/snake'
    },
    {
      id: 'tictactoe',
      name: 'Tic-Tac-Toe',
      description: 'Beat my AI. It\'s pretty basic but still fun.',
      image: '/images/tictactoe.svg',
      path: '/tictactoe'
    },
    {
      id: 'memory',
      name: 'Memory Match',
      description: 'Find the matching pairs. Gets tricky!',
      image: '/images/memory.svg',
      path: '/memory'
    },
    {
      id: 'hangman',
      name: 'Hangman',
      description: 'Classic word guessing. Don\'t get hung!',
      image: '/images/hangman.svg',
      path: '/hangman'
    },
    {
      id: 'scramble',
      name: 'Word Scramble',
      description: 'Unscramble the letters. Race the clock!',
      image: '/images/scramble.svg',
      path: '/scramble'
    },
    {
      id: 'math',
      name: 'Math Quiz',
      description: 'Quick math problems. How many can you solve?',
      image: '/images/math.svg',
      path: '/math'
    }
  ];

  return (
    <div className="home-container">
      <section className="hero">
        <h1>Welcome to the Arcade!</h1>
        <p>Some games I built to kill time. Feel free to play and beat my high scores 😎</p>
        {!user && (
          <div className="cta-buttons">
            <Link to="/register" className="cta-button primary">Get Started</Link>
            <Link to="/login" className="cta-button secondary">Login</Link>
          </div>
        )}
      </section>

      <section className="games-section">
        <h2>Games</h2>
        <div className="games-grid">
          {games.map(game => (
            <div key={game.id} className="game-card">
              <img src={game.image} alt={game.name} className="game-image" />
              <h3>{game.name}</h3>
              <p>{game.description}</p>
              <Link to={game.path} className="play-button">Play Now</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="features">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature">
            <h3>High Scores</h3>
            <p>See who's winning</p>
          </div>
          <div className="feature">
            <h3>Save Progress</h3>
            <p>Create an account</p>
          </div>
          <div className="feature">
            <h3>More Soon</h3>
            <p>Adding new games</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
