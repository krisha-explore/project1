const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['quantitative', 'logical', 'verbal', 'technical', 'programming']
    },
    difficulty: {
        type: String,
        required: true,
        enum: ['easy', 'medium', 'hard']
    },
    maxUnlockedLevel: {
        type: Number,
        default: 1 // Level 1 is unlocked by default
    },
    unlockedLevels: {
        type: [Number],
        default: [1],
        set: function(levels) {
            // Always ensure level 1 is included
            if (!levels.includes(1)) {
                levels.push(1);
            }
            return levels;
        }
    },
    completedLevels: {
        type: [Number],
        default: []
    },
    isAllLevelsCompleted: {
        type: Boolean,
        default: false
    },
    scores: [{
        level: Number,
        score: Number,
        attemptedAt: {
            type: Date,
            default: Date.now
        }
    }],
    seenQuestions: {
        type: Map,
        of: [mongoose.Schema.Types.ObjectId], // Store arrays of question IDs per level
        default: new Map()
    },
    attemptsCount: {
        type: Number,
        default: 1  // Track how many times user has gone through all levels
    }
}, {
    timestamps: true
});

// Ensure only one progress document per user/category/difficulty combination
progressSchema.index({ userId: 1, category: 1, difficulty: 1 }, { unique: true });

const UserProgress = mongoose.model('UserProgress', progressSchema);

module.exports = UserProgress;