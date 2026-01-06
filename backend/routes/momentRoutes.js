const express = require('express');
const router = express.Router();
const Moment = require('../models/Moment');

// Share new moment
router.post('/share', async (req, res) => {
  try {
    const { image, caption, challenge, user } = req.body;

    // Create new moment
    const newMoment = new Moment({
      image,
      caption,
      challenge,
      user: {
        name: user.name,
        username: user.username,
        avatar: user.avatar
      },
      likes: 0
    });

    await newMoment.save();

    res.status(201).json({
      success: true,
      message: 'Moment shared successfully',
      moment: newMoment
    });
  } catch (error) {
    console.error('Error sharing moment:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while sharing moment'
    });
  }
});

// Get all moments
router.get('/', async (req, res) => {
  try {
    const moments = await Moment.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      moments
    });
  } catch (error) {
    console.error('Error fetching moments:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching moments'
    });
  }
});

// Like a moment
router.put('/:id/like', async (req, res) => {
  try {
    const moment = await Moment.findById(req.params.id);
    if (!moment) {
      return res.status(404).json({
        success: false,
        message: 'Moment not found'
      });
    }

    moment.likes += 1;
    await moment.save();

    res.json({
      success: true,
      message: 'Moment liked successfully',
      likes: moment.likes
    });
  } catch (error) {
    console.error('Error liking moment:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while liking moment'
    });
  }
});

module.exports = router;