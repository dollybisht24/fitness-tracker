const Challenge = require('../models/Challenge');

// @desc    Create a new challenge
// @route   POST /api/challenges
// @access  Private
exports.createChallenge = async (req, res, next) => {
  try {
    const { title, description, duration, difficulty, startDate, endDate } = req.body;

    // Validate required fields
    if (!title || !description || !duration || !difficulty || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    const challenge = await Challenge.create({
      title,
      description,
      duration,
      difficulty,
      startDate,
      endDate,
      createdBy: req.user.id,
    });

    res.status(201).json({
      success: true,
      data: challenge,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all challenges with filtering and sorting
// @route   GET /api/challenges
// @access  Public
exports.getChallenges = async (req, res, next) => {
  try {
    const { difficulty, duration, sort } = req.query;

    let query = Challenge.find().populate('createdBy', 'name email');

    // Filter by difficulty
    if (difficulty) {
      query = query.where('difficulty').equals(difficulty);
    }

    // Filter by duration
    if (duration) {
      query = query.where('duration').lte(duration);
    }

    // Sorting
    if (sort) {
      if (sort === 'latest') {
        query = query.sort('-createdAt');
      } else if (sort === 'oldest') {
        query = query.sort('createdAt');
      }
    } else {
      query = query.sort('-createdAt');
    }

    const challenges = await query.exec();

    res.status(200).json({
      success: true,
      count: challenges.length,
      data: challenges,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single challenge
// @route   GET /api/challenges/:id
// @access  Public
exports.getChallenge = async (req, res, next) => {
  try {
    const challenge = await Challenge.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('participants', 'name email');

    if (!challenge) {
      return res.status(404).json({
        success: false,
        message: 'Challenge not found',
      });
    }

    res.status(200).json({
      success: true,
      data: challenge,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update challenge
// @route   PUT /api/challenges/:id
// @access  Private
exports.updateChallenge = async (req, res, next) => {
  try {
    let challenge = await Challenge.findById(req.params.id);

    if (!challenge) {
      return res.status(404).json({
        success: false,
        message: 'Challenge not found',
      });
    }

    // Make sure user is challenge creator
    if (challenge.createdBy.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this challenge',
      });
    }

    challenge = await Challenge.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: challenge,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete challenge
// @route   DELETE /api/challenges/:id
// @access  Private
exports.deleteChallenge = async (req, res, next) => {
  try {
    const challenge = await Challenge.findById(req.params.id);

    if (!challenge) {
      return res.status(404).json({
        success: false,
        message: 'Challenge not found',
      });
    }

    // Make sure user is challenge creator
    if (challenge.createdBy.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this challenge',
      });
    }

    await Challenge.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Challenge deleted successfully',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Join a challenge
// @route   POST /api/challenges/:id/join
// @access  Private
exports.joinChallenge = async (req, res, next) => {
  try {
    const challenge = await Challenge.findById(req.params.id);

    if (!challenge) {
      return res.status(404).json({
        success: false,
        message: 'Challenge not found',
      });
    }

    // Check if user already joined
    if (challenge.participants.includes(req.user.id)) {
      return res.status(400).json({
        success: false,
        message: 'You are already a participant in this challenge',
      });
    }

    challenge.participants.push(req.user.id);
    await challenge.save();

    res.status(200).json({
      success: true,
      message: 'Successfully joined the challenge',
      data: challenge,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
