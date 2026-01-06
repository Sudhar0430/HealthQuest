const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/healthquest', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Simple Challenge Schema
const challengeSchema = new mongoose.Schema({
  name: String,
  description: String,
  category: String,
  duration: Number,
  currentDay: { type: Number, default: 0 },
  xp: Number,
  hasBadge: { type: Boolean, default: false },
  status: { type: String, default: 'upcoming' },
  startDate: Date,
  endDate: Date,
  createdAt: { type: Date, default: Date.now }
});

const Challenge = mongoose.model('Challenge', challengeSchema);

// Routes
app.get('/api/health', (req, res) => {
  res.json({ message: 'HealthQuest Challenges API is running!' });
});

// Get all challenges
app.get('/api/challenges', async (req, res) => {
  try {
    const challenges = await Challenge.find().sort({ createdAt: -1 });
    res.json(challenges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new challenge
app.post('/api/challenges', async (req, res) => {
  try {
    const challenge = new Challenge(req.body);
    const savedChallenge = await challenge.save();
    res.status(201).json(savedChallenge);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update challenge
app.put('/api/challenges/:id', async (req, res) => {
  try {
    const challenge = await Challenge.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(challenge);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Challenges server running on port ${PORT}`);
});