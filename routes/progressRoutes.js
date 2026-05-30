const express = require('express');
const {
  addProgress,
  updateProgress,
  getUserProgress,
  getProgress,
  deleteProgress,
  getChallengeStats,
} = require('../controllers/progressController');
const protect = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/progress
// @desc    Get user progress
router.get('/', protect, getUserProgress);

// @route   POST /api/progress
// @desc    Add progress
router.post('/', protect, addProgress);

// @route   GET /api/progress/:id
// @desc    Get single progress record
router.get('/:id', protect, getProgress);

// @route   PUT /api/progress/:id
// @desc    Update progress
router.put('/:id', protect, updateProgress);

// @route   DELETE /api/progress/:id
// @desc    Delete progress record
router.delete('/:id', protect, deleteProgress);

// @route   GET /api/progress/challenge/:challengeId/stats
// @desc    Get challenge statistics
router.get('/challenge/:challengeId/stats', getChallengeStats);

module.exports = router;
