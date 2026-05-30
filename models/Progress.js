const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    challenge: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Challenge',
      required: true,
    },
    completedDays: {
      type: Number,
      required: [true, 'Please provide completed days'],
      min: [0, 'Completed days cannot be negative'],
      default: 0,
    },
    caloriesBurned: {
      type: Number,
      required: [true, 'Please provide calories burned'],
      min: [0, 'Calories burned cannot be negative'],
      default: 0,
    },
    status: {
      type: String,
      enum: ['not_started', 'in_progress', 'completed', 'abandoned'],
      default: 'not_started',
    },
    notes: {
      type: String,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Ensure unique user-challenge combination
progressSchema.index({ user: 1, challenge: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);
