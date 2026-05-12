const express = require('express');
const Request = require('../models/Request');
const Delegation = require('../models/Delegation');
const { auth, roleAuth } = require('../middleware/auth');

const router = express.Router();

// Create request (REQUESTER)
router.post('/', auth, roleAuth(['REQUESTER']), async (req, res) => {
  const { title, description } = req.body;
  try {
    const request = new Request({ requester: req.user.user.id, title, description });
    await request.save();
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get requests (for requester: own, for manager/delegate: all pending)
router.get('/', auth, async (req, res) => {
  try {
    let requests;
    if (req.user.user.role === 'REQUESTER') {
      requests = await Request.find({ requester: req.user.user.id }).populate('requester', 'username');
    } else {
      // MANAGER or DELEGATE can see pending requests
      requests = await Request.find({ status: 'pending' }).populate('requester', 'username');
    }
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Approve/Reject request (MANAGER or DELEGATE)
router.put('/:id', auth, roleAuth(['MANAGER', 'DELEGATE']), async (req, res) => {
  const { status } = req.body; // 'approved' or 'rejected'
  try {
    const request = await Request.findById(req.params.id);
    if (!request || request.status !== 'pending') {
      return res.status(400).json({ message: 'Invalid request' });
    }

    // Check delegation if user is DELEGATE
    if (req.user.user.role === 'DELEGATE') {
      const delegation = await Delegation.findOne({ delegate: req.user.user.id, isActive: true });
      if (!delegation) {
        return res.status(403).json({ message: 'Delegation not active' });
      }
    }

    request.status = status;
    request.approvedBy = req.user.user.id;
    await request.save();
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;