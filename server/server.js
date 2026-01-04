require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// In-memory storage (replace with database in production)
let users = [];
let scores = [];

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Gaming platform API is running' });
});

// User routes
app.post('/api/auth/register', (req, res) => {
  const { username, email, password } = req.body;
  
  if (!username || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const existingUser = users.find(u => u.email === email || u.username === username);
  if (existingUser) {
    return res.status(400).json({ error: 'User already exists' });
  }

  const newUser = {
    id: Date.now().toString(),
    username,
    email,
    password, // In production, hash this!
    createdAt: new Date()
  };

  users.push(newUser);
  res.status(201).json({ 
    message: 'User created successfully',
    user: { id: newUser.id, username: newUser.username, email: newUser.email }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  res.json({ 
    message: 'Login successful',
    user: { id: user.id, username: user.username, email: user.email }
  });
});

// Score routes
app.post('/api/scores', (req, res) => {
  const { userId, username, game, score } = req.body;

  const newScore = {
    id: Date.now().toString(),
    userId,
    username,
    game,
    score,
    createdAt: new Date()
  };

  scores.push(newScore);
  res.status(201).json(newScore);
});

app.get('/api/scores/:game', (req, res) => {
  const { game } = req.params;
  const gameScores = scores
    .filter(s => s.game === game)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  res.json(gameScores);
});

app.get('/api/scores', (req, res) => {
  const allScores = scores
    .sort((a, b) => b.score - a.score)
    .slice(0, 20);

  res.json(allScores);
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/build/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`🎮 Gaming platform server running on port ${PORT}`);
});
