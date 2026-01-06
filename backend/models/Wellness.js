const mongoose = require('mongoose');

const wellnessActivitySchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['activity', 'nutrition', 'mindfulness']
  },
  subtype: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    default: 0
  },
  description: {
    type: String,
    required: true
  },
  intensity: {
    type: String,
    enum: ['Light', 'Moderate', 'Vigorous'],
    default: 'Moderate'
  },
  mood: {
    type: String,
    default: ''
  },
  notes: {
    type: String,
    default: ''
  },
  date: {
    type: Date,
    default: Date.now
  },
  userId: {
    type: String,
    default: 'default-user'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const habitSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['health', 'mindfulness', 'nutrition', 'sleep', 'productivity']
  },
  streak: {
    type: Number,
    default: 0
  },
  weeklyProgress: {
    type: [Boolean],
    default: [false, false, false, false, false, false, false]
  },
  userId: {
    type: String,
    default: 'default-user'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

const reminderSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  repeat: {
    type: String,
    enum: ['daily', 'weekdays', 'weekends', 'once'],
    default: 'daily'
  },
  active: {
    type: Boolean,
    default: true
  },
  userId: {
    type: String,
    default: 'default-user'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const wellnessStatsSchema = new mongoose.Schema({
  userId: {
    type: String,
    default: 'default-user'
  },
  date: {
    type: Date,
    default: Date.now
  },
  activity: {
    steps: { type: Number, default: 0 },
    goal: { type: Number, default: 10000 },
    weeklyProgress: { type: Number, default: 0 },
    weeklyData: { type: [Number], default: [0, 0, 0, 0, 0, 0, 0] }
  },
  sleep: {
    hours: { type: Number, default: 0 },
    goal: { type: Number, default: 8 },
    weeklyProgress: { type: Number, default: 0 },
    weeklyData: { type: [Number], default: [0, 0, 0, 0, 0, 0, 0] }
  },
  hydration: {
    glasses: { type: Number, default: 0 },
    goal: { type: Number, default: 8 },
    remaining: { type: Number, default: 8 },
    weeklyData: { type: [Number], default: [0, 0, 0, 0, 0, 0, 0] }
  },
  mindfulness: {
    minutes: { type: Number, default: 0 },
    goal: { type: Number, default: 15 },
    remaining: { type: Number, default: 15 },
    weeklyData: { type: [Number], default: [0, 0, 0, 0, 0, 0, 0] }
  }
});

// Create models
const WellnessActivity = mongoose.model('WellnessActivity', wellnessActivitySchema);
const Habit = mongoose.model('Habit', habitSchema);
const Reminder = mongoose.model('Reminder', reminderSchema);
const WellnessStats = mongoose.model('WellnessStats', wellnessStatsSchema);

module.exports = {
  WellnessActivity,
  Habit,
  Reminder,
  WellnessStats
};