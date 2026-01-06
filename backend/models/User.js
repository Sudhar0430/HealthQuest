const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firebaseUid: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    displayName: {
        type: String,
        required: true
    },
    firstName: String,
    lastName: String,
    points: {
        type: Number,
        default: 0
    },
    dayStreak: {
        type: Number,
        default: 0
    },
    badgesEarned: {
        type: Number,
        default: 0
    },
    weeklyProgress: {
        type: Number,
        default: 0
    },
    leaderboardRank: {
        type: Number,
        default: 0
    },
    lastLogin: {
        type: Date,
        default: Date.now
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('User', userSchema);