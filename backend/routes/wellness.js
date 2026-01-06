const express = require('express');
const router = express.Router();
const { WellnessActivity, Habit, Reminder, WellnessStats } = require('../models/Wellness');

// ===== WELLNESS ACTIVITIES =====

// GET all wellness activities
router.get('/activities', async (req, res) => {
  try {
    const activities = await WellnessActivity.find().sort({ createdAt: -1 });
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create new wellness activity
router.post('/activities', async (req, res) => {
  try {
    const activity = new WellnessActivity(req.body);
    const savedActivity = await activity.save();
    res.status(201).json(savedActivity);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET activities by type
router.get('/activities/type/:type', async (req, res) => {
  try {
    const activities = await WellnessActivity.find({ type: req.params.type }).sort({ createdAt: -1 });
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ===== HABITS =====

// GET all habits
router.get('/habits', async (req, res) => {
  try {
    const habits = await Habit.find().sort({ createdAt: -1 });
    res.json(habits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create new habit
router.post('/habits', async (req, res) => {
  try {
    const habit = new Habit(req.body);
    const savedHabit = await habit.save();
    res.status(201).json(savedHabit);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update habit progress
router.put('/habits/:id', async (req, res) => {
  try {
    const habit = await Habit.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    
    if (!habit) {
      return res.status(404).json({ message: 'Habit not found' });
    }
    
    res.json(habit);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE habit
router.delete('/habits/:id', async (req, res) => {
  try {
    const habit = await Habit.findByIdAndDelete(req.params.id);
    if (!habit) {
      return res.status(404).json({ message: 'Habit not found' });
    }
    res.json({ message: 'Habit deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ===== REMINDERS =====

// GET all reminders
router.get('/reminders', async (req, res) => {
  try {
    const reminders = await Reminder.find().sort({ createdAt: -1 });
    res.json(reminders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create new reminder
router.post('/reminders', async (req, res) => {
  try {
    const reminder = new Reminder(req.body);
    const savedReminder = await reminder.save();
    res.status(201).json(savedReminder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT toggle reminder active status
router.put('/reminders/:id/toggle', async (req, res) => {
  try {
    const reminder = await Reminder.findById(req.params.id);
    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }
    
    reminder.active = !reminder.active;
    const updatedReminder = await reminder.save();
    
    res.json(updatedReminder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE reminder
router.delete('/reminders/:id', async (req, res) => {
  try {
    const reminder = await Reminder.findByIdAndDelete(req.params.id);
    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }
    res.json({ message: 'Reminder deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ===== WELLNESS STATS =====

// GET wellness stats
router.get('/stats', async (req, res) => {
  try {
    const stats = await WellnessStats.findOne().sort({ createdAt: -1 });
    if (!stats) {
      // Create default stats if none exist
      const defaultStats = new WellnessStats();
      const savedStats = await defaultStats.save();
      return res.json(savedStats);
    }
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT update wellness stats
router.put('/stats', async (req, res) => {
  try {
    let stats = await WellnessStats.findOne().sort({ createdAt: -1 });
    
    if (!stats) {
      stats = new WellnessStats(req.body);
    } else {
      Object.assign(stats, req.body);
    }
    
    const updatedStats = await stats.save();
    res.json(updatedStats);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Health check
router.get('/health', (req, res) => {
  res.json({ message: 'Wellness API is running!' });
});

module.exports = router;