// backend/models/Habit.js
const mongoose = require('mongoose');

const habitSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        ref: 'User'
    },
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
    isActive: {
        type: Boolean,
        default: true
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

// Update timestamp before saving
habitSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Habit', habitSchema);