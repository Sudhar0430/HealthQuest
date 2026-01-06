const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Create or update user
router.post('/', async (req, res) => {
    try {
        const { firebaseUid, email, displayName, firstName, lastName } = req.body;
        
        let user = await User.findOne({ firebaseUid });
        
        if (user) {
            // Update existing user
            user.lastLogin = new Date();
            user = await user.save();
        } else {
            // Create new user
            user = new User({
                firebaseUid,
                email,
                displayName,
                firstName,
                lastName,
                points: 1250,
                dayStreak: 28,
                badgesEarned: 14,
                weeklyProgress: 75,
                leaderboardRank: 5
            });
            
            user = await user.save();
        }

        res.json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get user by Firebase UID
router.get('/:firebaseUid', async (req, res) => {
    try {
        const user = await User.findOne({ firebaseUid: req.params.firebaseUid });
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update user stats
router.put('/:firebaseUid/stats', async (req, res) => {
    try {
        const { points, dayStreak, badgesEarned, weeklyProgress, leaderboardRank } = req.body;
        
        const user = await User.findOneAndUpdate(
            { firebaseUid: req.params.firebaseUid },
            {
                points,
                dayStreak,
                badgesEarned,
                weeklyProgress,
                leaderboardRank,
                lastLogin: new Date()
            },
            { new: true }
        );

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;