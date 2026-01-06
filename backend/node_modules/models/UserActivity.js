const mongoose = require('mongoose');

const userActivitySchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    activityData: {
        steps: Number,
        workouts: Number,
        meditation: Number,
        water: Number,
        sleep: Number
    }
});

module.exports = mongoose.model('UserActivity', userActivitySchema);