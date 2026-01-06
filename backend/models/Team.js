const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  challenge: {
    type: String,
    required: true
  },
  createdBy: {
    type: String,
    required: true
  },
  members: {
    type: Number,
    default: 1
  },
  points: {
    type: Number,
    default: 0
  },
  progress: {
    type: Number,
    default: 0
  },
  target: {
    type: Number,
    default: 7
  },
  streak: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Team', teamSchema);