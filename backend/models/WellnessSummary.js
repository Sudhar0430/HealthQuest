// backend/models/WellnessSummary.js
const mongoose = require('mongoose');

const wellnessSummarySchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        ref: 'User'
    },
    date: {
        type: Date,
        required: true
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

// Compound index for efficient queries
wellnessSummarySchema.index({ userId: 1, date: 1 }, { unique: true });

// Update timestamp before saving
wellnessSummarySchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('WellnessSummary', wellnessSummarySchema);