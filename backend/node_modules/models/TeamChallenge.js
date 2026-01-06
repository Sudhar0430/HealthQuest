// backend/models/TeamChallenge.js
const mongoose = require('mongoose');

const teamChallengeSchema = new mongoose.Schema({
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
        enum: ['physical', 'mindfulness', 'nutrition', 'habits']
    },
    duration: {
        type: Number,
        required: true,
        min: 1
    },
    xp: {
        type: Number,
        required: true,
        min: 1
    },
    hasBadge: {
        type: Boolean,
        default: false
    },
    maxParticipants: {
        type: Number,
        default: 50
    },
    currentParticipants: {
        type: Number,
        default: 0
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date
    },
    createdBy: {
        type: String, // userId
        required: true
    },
    status: {
        type: String,
        enum: ['active', 'upcoming', 'completed', 'cancelled'],
        default: 'upcoming'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

teamChallengeSchema.pre('save', function(next) {
    if (this.isModified('startDate') || this.isModified('duration')) {
        this.endDate = new Date(this.startDate);
        this.endDate.setDate(this.endDate.getDate() + this.duration);
    }
    next();
});

module.exports = mongoose.model('TeamChallenge', teamChallengeSchema);