const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/healthquest';

mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Goal Schema
const goalSchema = new mongoose.Schema({
    userId: { type: String, required: true, default: 'user1' },
    type: { type: String, required: true },
    target: { type: Number, required: true },
    current: { type: Number, default: 0 },
    unit: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

const Goal = mongoose.model('Goal', goalSchema);

// User Schema
const userSchema = new mongoose.Schema({
    userId: { type: String, required: true, unique: true },
    points: { type: Number, default: 0 },
    badgesEarned: { type: Number, default: 0 },
    dayStreak: { type: Number, default: 0 },
    leaderboardRank: { type: Number, default: 0 },
    lastActivityDate: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Routes

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'HealthQuest API is running!' });
});

// Get all goals for user
app.get('/api/goals', async (req, res) => {
    try {
        const goals = await Goal.find({ userId: 'user1' }).sort({ createdAt: -1 });
        res.json({
            success: true,
            data: goals,
            count: goals.length
        });
    } catch (error) {
        console.error('Error fetching goals:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to fetch goals',
            error: error.message 
        });
    }
});

// Create new goal
app.post('/api/goals', async (req, res) => {
    try {
        const { type, target } = req.body;
        
        if (!type || !target) {
            return res.status(400).json({
                success: false,
                message: 'Type and target are required'
            });
        }

        const units = {
            steps: 'steps',
            workouts: 'workouts',
            water: 'glasses',
            meditation: 'mins',
            sleep: 'hours'
        };

        const goal = new Goal({
            userId: 'user1',
            type,
            target,
            unit: units[type] || type
        });

        const savedGoal = await goal.save();
        
        res.status(201).json({
            success: true,
            data: savedGoal,
            message: 'Goal created successfully'
        });
    } catch (error) {
        console.error('Error creating goal:', error);
        res.status(400).json({ 
            success: false, 
            message: 'Failed to create goal',
            error: error.message 
        });
    }
});

// Update goal progress
app.put('/api/goals/:id', async (req, res) => {
    try {
        const { current } = req.body;
        
        if (current === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Current progress value is required'
            });
        }

        const goal = await Goal.findByIdAndUpdate(
            req.params.id,
            { 
                current,
                updatedAt: Date.now()
            },
            { new: true }
        );

        if (!goal) {
            return res.status(404).json({ 
                success: false,
                message: 'Goal not found' 
            });
        }

        res.json({
            success: true,
            data: goal,
            message: 'Goal progress updated successfully'
        });
    } catch (error) {
        console.error('Error updating goal:', error);
        res.status(400).json({ 
            success: false,
            message: 'Failed to update goal progress',
            error: error.message 
        });
    }
});

// Delete goal
app.delete('/api/goals/:id', async (req, res) => {
    try {
        const goal = await Goal.findByIdAndDelete(req.params.id);
        if (!goal) {
            return res.status(404).json({ 
                success: false,
                message: 'Goal not found' 
            });
        }
        res.json({ 
            success: true,
            message: 'Goal deleted successfully' 
        });
    } catch (error) {
        console.error('Error deleting goal:', error);
        res.status(500).json({ 
            success: false,
            message: 'Failed to delete goal',
            error: error.message 
        });
    }
});

// Get user dashboard data - FIXED ENDPOINT
app.get('/api/user', async (req, res) => {
    try {
        let user = await User.findOne({ userId: 'user1' });
        
        if (!user) {
            // Create default user if doesn't exist
            user = new User({
                userId: 'user1',
                points: 1250,
                badgesEarned: 14,
                dayStreak: 28,
                leaderboardRank: 5
            });
            await user.save();
        }
        
        res.json({
            success: true,
            data: user
        });
    } catch (error) {
        console.error('Error fetching user data:', error);
        res.status(500).json({ 
            success: false,
            message: 'Failed to fetch user data',
            error: error.message 
        });
    }
});

// Create or update user - NEW ENDPOINT
app.post('/api/user', async (req, res) => {
    try {
        const { points, badgesEarned, dayStreak, leaderboardRank } = req.body;
        
        const user = await User.findOneAndUpdate(
            { userId: 'user1' },
            {
                points: points || 1250,
                badgesEarned: badgesEarned || 14,
                dayStreak: dayStreak || 28,
                leaderboardRank: leaderboardRank || 5,
                lastActivityDate: Date.now()
            },
            { new: true, upsert: true }
        );

        res.json({
            success: true,
            data: user,
            message: 'User data saved successfully'
        });
    } catch (error) {
        console.error('Error saving user data:', error);
        res.status(400).json({ 
            success: false,
            message: 'Failed to save user data',
            error: error.message 
        });
    }
});

// Update user dashboard data
app.put('/api/user', async (req, res) => {
    try {
        const { points, badgesEarned, dayStreak, leaderboardRank } = req.body;
        
        const user = await User.findOneAndUpdate(
            { userId: 'user1' },
            {
                points,
                badgesEarned,
                dayStreak,
                leaderboardRank,
                lastActivityDate: Date.now()
            },
            { new: true, upsert: true }
        );

        res.json({
            success: true,
            data: user,
            message: 'User data updated successfully'
        });
    } catch (error) {
        console.error('Error updating user data:', error);
        res.status(400).json({ 
            success: false,
            message: 'Failed to update user data',
            error: error.message 
        });
    }
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'API endpoint not found'
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});