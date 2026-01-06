const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        ref: 'User'
    },
    type: {
        type: String,
        required: true,
        enum: ['steps', 'workouts', 'water', 'meditation', 'sleep']
    },
    current: {
        type: Number,
        default: 0
    },
    target: {
        type: Number,
        required: true
    },
    unit: {
        type: String,
        required: true
    },
    progress: {
        type: Number,
        default: 0
    },
    isCompleted: {
        type: Boolean,
        default: false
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

// Calculate progress before saving
goalSchema.pre('save', function(next) {
    this.progress = (this.current / this.target) * 100;
    this.isCompleted = this.current >= this.target;
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Goal', goalSchema);