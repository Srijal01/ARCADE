import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import SnakeGame from './components/games/SnakeGame';
import TicTacToe from './components/games/TicTacToe';
import MemoryGame from './components/games/MemoryGame';
import Hangman from './components/games/Hangman';
import WordScramble from './components/games/WordScramble';
import MathQuiz from './components/games/MathQuiz';
import Leaderboard from './components/Leaderboard';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              ARCADE
            </Link>
            <ul className="nav-menu">
              <li><Link to="/" className="nav-link">Home</Link></li>
              <li><Link to="/leaderboard" className="nav-link">High Scores</Link></li>
              {user ? (
                <>
                  <li className="nav-user">👤 {user.username}</li>
                  <li><button onClick={handleLogout} className="nav-button">Logout</button></li>
                </>
              ) : (
                <>
                  <li><Link to="/login" className="nav-link">Login</Link></li>
                  <li><Link to="/register" className="nav-link">Register</Link></li>
                </>
              )}
            </ul>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/snake" element={<SnakeGame user={user} />} />
          <Route path="/tictactoe" element={<TicTacToe user={user} />} />
          <Route path="/memory" element={<MemoryGame user={user} />} />
          <Route path="/hangman" element={<Hangman user={user} />} />
          <Route path="/scramble" element={<WordScramble user={user} />} />
          <Route path="/math" element={<MathQuiz user={user} />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register onLogin={handleLogin} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
