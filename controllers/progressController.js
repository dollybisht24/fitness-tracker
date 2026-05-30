const Progress = require('../models/Progress');
const Challenge = require('../models/Challenge');

// @desc    Add progress
// @route   POST /api/progress
// @access  Private
exports.addProgress = async (req, res, next) => {
  try {
    const { challengeId, completedDays, caloriesBurned, status, notes } = req.body;

    // Validate required fields
    if (!challengeId || completedDays === undefined || caloriesBurned === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide challengeId, completedDays, and caloriesBurned',
      });
    }

    // Check if challenge exists
    const challenge = await Challenge.findById(challengeId);
    if (!challenge) {
      return res.status(404).json({
        success: false,
        message: 'Challenge not found',
      });
    }

    // Check if progress already exists
    let progress = await Progress.findOne({
      user: req.user.id,
      challenge: challengeId,
    });

    if (progress) {
      return res.status(400).json({
        success: false,
        message: 'Progress already exists for this challenge. Use update endpoint.',
      });
    }

    progress = await Progress.create({
      user: req.user.id,
      challenge: challengeId,
      completedDays,
      caloriesBurned,
      status: status || 'in_progress',
      notes,
    });

    await progress.populate('user challenge');

    res.status(201).json({
      success: true,
      data: progress,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update progress
// @route   PUT /api/progress/:id
// @access  Private
exports.updateProgress = async (req, res, next) => {
  try {
    let progress = await Progress.findById(req.params.id);

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: 'Progress record not found',
      });
    }

    // Make sure user owns the progress record
    if (progress.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this progress record',
      });
    }

    // Update fields
    if (req.body.completedDays !== undefined) {
      progress.completedDays = req.body.completedDays;
    }
    if (req.body.caloriesBurned !== undefined) {
      progress.caloriesBurned = req.body.caloriesBurned;
    }
    if (req.body.status !== undefined) {
      progress.status = req.body.status;
    }
    if (req.body.notes !== undefined) {
      progress.notes = req.body.notes;
    }

    progress.lastUpdated = Date.now();
    await progress.save();

    await progress.populate('user challenge');

    res.status(200).json({
      success: true,
      data: progress,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get user progress
// @route   GET /api/progress
// @access  Private
exports.getUserProgress = async (req, res, next) => {
  try {
    const { challengeId, sort } = req.query;

    let query = Progress.find({ user: req.user.id })
      .populate('challenge')
      .populate('user', 'name email');

    if (challengeId) {
      query = query.where('challenge').equals(challengeId);
    }

    // Sorting
    if (sort === 'highest_calories') {
      query = query.sort('-caloriesBurned');
    } else if (sort === 'most_days') {
      query = query.sort('-completedDays');
    } else {
      query = query.sort('-lastUpdated');
    }

    const progress = await query.exec();

    res.status(200).json({
      success: true,
      count: progress.length,
      data: progress,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single progress record
// @route   GET /api/progress/:id
// @access  Private
exports.getProgress = async (req, res, next) => {
  try {
    const progress = await Progress.findById(req.params.id)
      .populate('user', 'name email age fitnessGoal')
      .populate('challenge');

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: 'Progress record not found',
      });
    }

    // Make sure user owns the progress record
    if (progress.user._id.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to view this progress record',
      });
    }

    res.status(200).json({
      success: true,
      data: progress,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete progress record
// @route   DELETE /api/progress/:id
// @access  Private
exports.deleteProgress = async (req, res, next) => {
  try {
    const progress = await Progress.findById(req.params.id);

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: 'Progress record not found',
      });
    }

    // Make sure user owns the progress record
    if (progress.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this progress record',
      });
    }

    await Progress.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Progress record deleted successfully',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get challenge statistics
// @route   GET /api/progress/challenge/:challengeId/stats
// @access  Public
exports.getChallengeStats = async (req, res, next) => {
  try {
    const { challengeId } = req.params;

    const challenge = await Challenge.findById(challengeId);
    if (!challenge) {
      return res.status(404).json({
        success: false,
        message: 'Challenge not found',
      });
    }

    const stats = await Progress.aggregate([
      { $match: { challenge: require('mongoose').Types.ObjectId(challengeId) } },
      {
        $group: {
          _id: '$challenge',
          totalParticipants: { $sum: 1 },
          totalCaloriesBurned: { $sum: '$caloriesBurned' },
          avgCompletedDays: { $avg: '$completedDays' },
          avgCaloriesBurned: { $avg: '$caloriesBurned' },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: stats[0] || {
        totalParticipants: 0,
        totalCaloriesBurned: 0,
        avgCompletedDays: 0,
        avgCaloriesBurned: 0,
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
