const express = require('express');
const router = express.Router();
const Goal = require('../models/Goal');

// Get all goals for a user
router.get('/:userId', async (req, res) => {
    try {
        const goals = await Goal.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.json(goals);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a new goal
router.post('/', async (req, res) => {
    try {
        const { userId, type, target, unit } = req.body;
        
        const goal = new Goal({
            userId,
            type,
            target,
            unit,
            current: 0
        });

        const savedGoal = await goal.save();
        res.status(201).json(savedGoal);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update goal progress
router.put('/:id', async (req, res) => {
    try {
        const { current } = req.body;
        
        const goal = await Goal.findByIdAndUpdate(
            req.params.id,
            { 
                current,
                updatedAt: Date.now()
            },
            { new: true }
        );

        if (!goal) {
            return res.status(404).json({ message: 'Goal not found' });
        }

        res.json(goal);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete a goal
router.delete('/:id', async (req, res) => {
    try {
        const goal = await Goal.findByIdAndDelete(req.params.id);
        
        if (!goal) {
            return res.status(404).json({ message: 'Goal not found' });
        }

        res.json({ message: 'Goal deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;