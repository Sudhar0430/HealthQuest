const express = require('express');
const router = express.Router();
const Team = require('../models/Team');

// Create new team
router.post('/create', async (req, res) => {
  try {
    const { name, description, challenge, createdBy } = req.body;

    // Check if team name already exists
    const existingTeam = await Team.findOne({ name });
    if (existingTeam) {
      return res.status(400).json({ 
        success: false, 
        message: 'Team name already exists' 
      });
    }

    // Create new team
    const newTeam = new Team({
      name,
      description,
      challenge,
      createdBy,
      members: 1,
      points: 0,
      progress: 0,
      target: 7,
      streak: 0
    });

    await newTeam.save();

    res.status(201).json({
      success: true,
      message: 'Team created successfully',
      team: newTeam
    });
  } catch (error) {
    console.error('Error creating team:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating team'
    });
  }
});

// Get all teams
router.get('/', async (req, res) => {
  try {
    const teams = await Team.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      teams
    });
  } catch (error) {
    console.error('Error fetching teams:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching teams'
    });
  }
});

// Get team by ID
router.get('/:id', async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);
    if (!team) {
      return res.status(404).json({
        success: false,
        message: 'Team not found'
      });
    }
    res.json({
      success: true,
      team
    });
  } catch (error) {
    console.error('Error fetching team:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching team'
    });
  }
});

module.exports = router;