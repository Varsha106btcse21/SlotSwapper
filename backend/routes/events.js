const express = require('express');
const { body, validationResult } = require('express-validator');
const Event = require('../models/Event');
const auth = require('../middleware/auth');

const router = express.Router();

// Get user's events
router.get('/my-events', auth, async (req, res) => {
  try {
    const events = await Event.find({ owner: req.user._id })
      .sort({ startTime: 1 });
    res.json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create event
router.post('/', [
  auth,
  body('title').notEmpty().withMessage('Title is required'),
  body('startTime').isISO8601().withMessage('Valid start time is required'),
  body('endTime').isISO8601().withMessage('Valid end time is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, startTime, endTime, category, status } = req.body;

    const event = new Event({
      title,
      description,
      startTime,
      endTime,
      category: category || 'work',
      status: status || 'BUSY',
      owner: req.user._id
    });

    await event.save();
    res.status(201).json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update event
router.patch('/:id', auth, async (req, res) => {
  try {
    const event = await Event.findOne({ _id: req.params.id, owner: req.user._id });
    
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const allowedUpdates = ['title', 'description', 'startTime', 'endTime', 'category', 'status'];
    const updates = Object.keys(req.body);
    
    updates.forEach(update => {
      if (allowedUpdates.includes(update)) {
        event[update] = req.body[update];
      }
    });

    await event.save();
    res.json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete event
router.delete('/:id', auth, async (req, res) => {
  try {
    const event = await Event.findOneAndDelete({ 
      _id: req.params.id, 
      owner: req.user._id 
    });

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;