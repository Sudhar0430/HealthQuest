const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/healthquest';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Wellness - Connected to MongoDB'))
.catch(err => console.error('❌ Wellness - MongoDB connection error:', err));

// Routes - CORRECT PATH (since serverw.js is in backend folder)
app.use('/api/wellness', require('./routes/wellness'));

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ message: 'HealthQuest Wellness API is running!' });
});

// Test route
app.get('/api/wellness/test', (req, res) => {
  res.json({ message: 'Wellness API test successful!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🌿 Wellness server running on port ${PORT}`);
  console.log(`📊 MongoDB: ${MONGODB_URI}`);
});