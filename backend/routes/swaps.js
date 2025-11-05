const express = require('express');
const { body, validationResult } = require('express-validator');
const Event = require('../models/Event');
const SwapRequest = require('../models/SwapRequest');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all swappable slots from other users
router.get('/swappable-slots', auth, async (req, res) => {
  try {
    const slots = await Event.find({
      owner: { $ne: req.user._id },
      status: 'SWAPPABLE'
    })
    .populate('owner', 'name email')
    .sort({ startTime: 1 });

    res.json(slots);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create swap request
router.post('/request', [
  auth,
  body('mySlotId').notEmpty().withMessage('My slot ID is required'),
  body('theirSlotId').notEmpty().withMessage('Their slot ID is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { mySlotId, theirSlotId } = req.body;

    // Verify both slots exist and are SWAPPABLE
    const [mySlot, theirSlot] = await Promise.all([
      Event.findOne({ _id: mySlotId, owner: req.user._id, status: 'SWAPPABLE' }),
      Event.findOne({ _id: theirSlotId, status: 'SWAPPABLE', owner: { $ne: req.user._id } })
    ]);

    if (!mySlot) {
      return res.status(400).json({ message: 'Your slot is not available for swapping' });
    }

    if (!theirSlot) {
      return res.status(400).json({ message: 'Requested slot is not available for swapping' });
    }

    // Create swap request
    const swapRequest = new SwapRequest({
      requester: req.user._id,
      requestedUser: theirSlot.owner,
      requesterSlot: mySlotId,
      requestedSlot: theirSlotId,
      status: 'PENDING'
    });

    // Update both slots to SWAP_PENDING
    mySlot.status = 'SWAP_PENDING';
    theirSlot.status = 'SWAP_PENDING';

    await Promise.all([
      swapRequest.save(),
      mySlot.save(),
      theirSlot.save()
    ]);

    await swapRequest.populate('requesterSlot');
    await swapRequest.populate('requestedSlot');
    await swapRequest.populate('requester', 'name email');
    await swapRequest.populate('requestedUser', 'name email');

    res.status(201).json(swapRequest);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Respond to swap request
router.post('/response/:requestId', [
  auth,
  body('accepted').isBoolean().withMessage('Accepted must be a boolean')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { requestId } = req.params;
    const { accepted } = req.body;

    const swapRequest = await SwapRequest.findOne({
      _id: requestId,
      requestedUser: req.user._id,
      status: 'PENDING'
    });

    if (!swapRequest) {
      return res.status(404).json({ message: 'Swap request not found' });
    }

    if (accepted) {
      // ACCEPTED: Swap the owners
      const [requesterSlot, requestedSlot] = await Promise.all([
        Event.findById(swapRequest.requesterSlot),
        Event.findById(swapRequest.requestedSlot)
      ]);

      // Swap owners
      const tempOwner = requesterSlot.owner;
      requesterSlot.owner = requestedSlot.owner;
      requestedSlot.owner = tempOwner;

      // Set both slots back to BUSY
      requesterSlot.status = 'BUSY';
      requestedSlot.status = 'BUSY';

      swapRequest.status = 'ACCEPTED';

      await Promise.all([
        requesterSlot.save(),
        requestedSlot.save(),
        swapRequest.save()
      ]);
    } else {
      // REJECTED: Reset slots to SWAPPABLE
      await Promise.all([
        Event.updateOne(
          { _id: swapRequest.requesterSlot },
          { status: 'SWAPPABLE' }
        ),
        Event.updateOne(
          { _id: swapRequest.requestedSlot },
          { status: 'SWAPPABLE' }
        )
      ]);

      swapRequest.status = 'REJECTED';
      await swapRequest.save();
    }

    res.json({ message: `Swap request ${accepted ? 'accepted' : 'rejected'}` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's swap requests
router.get('/my-requests', auth, async (req, res) => {
  try {
    const [incoming, outgoing] = await Promise.all([
      SwapRequest.find({ requestedUser: req.user._id })
        .populate('requester', 'name email')
        .populate('requesterSlot')
        .populate('requestedSlot')
        .sort({ createdAt: -1 }),
      
      SwapRequest.find({ requester: req.user._id })
        .populate('requestedUser', 'name email')
        .populate('requesterSlot')
        .populate('requestedSlot')
        .sort({ createdAt: -1 })
    ]);

    res.json({ incoming, outgoing });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;