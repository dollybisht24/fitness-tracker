const express = require('express');
const {
  createChallenge,
  getChallenges,
  getChallenge,
  updateChallenge,
  deleteChallenge,
  joinChallenge,
} = require('../controllers/challengeController');
const protect = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/challenges
// @desc    Get all challenges with filtering and sorting
router.get('/', getChallenges);

// @route   POST /api/challenges
// @desc    Create a new challenge
router.post('/', protect, createChallenge);

// @route   GET /api/challenges/:id
// @desc    Get single challenge
router.get('/:id', getChallenge);

// @route   PUT /api/challenges/:id
// @desc    Update challenge
router.put('/:id', protect, updateChallenge);

// @route   DELETE /api/challenges/:id
// @desc    Delete challenge
router.delete('/:id', protect, deleteChallenge);

// @route   POST /api/challenges/:id/join
// @desc    Join a challenge
router.post('/:id/join', protect, joinChallenge);

module.exports = router;
