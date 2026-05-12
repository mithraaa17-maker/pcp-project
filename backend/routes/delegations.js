const express = require('express');
const Delegation = require('../models/Delegation');
const User = require('../models/User');
const { auth, roleAuth } = require('../middleware/auth');

const router = express.Router();

// Create delegation (MANAGER)
router.post('/', auth, roleAuth(['MANAGER']), async (req, res) => {
  const { delegateId, isActive, endDate } = req.body;
  try {
    const delegate = await User.findById(delegateId);
    if (!delegate) {
      return res.status(400).json({ message: 'Delegate not found' });
    }
    const delegation = new Delegation({
      manager: req.user.user.id,
      delegate: delegateId,
      isActive: isActive !== undefined ? isActive : true,
      endDate
    });
    await delegation.save();
    res.json(delegation);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get delegations (MANAGER)
router.get('/', auth, roleAuth(['MANAGER']), async (req, res) => {
  try {
    const delegations = await Delegation.find({ manager: req.user.user.id }).populate('delegate', 'username');
    res.json(delegations);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update delegation (MANAGER)
router.put('/:id', auth, roleAuth(['MANAGER']), async (req, res) => {
  const { isActive, endDate } = req.body;
  try {
    const delegation = await Delegation.findById(req.params.id);
    if (!delegation || delegation.manager.toString() !== req.user.user.id) {
      return res.status(404).json({ message: 'Delegation not found' });
    }
    if (isActive !== undefined) delegation.isActive = isActive;
    if (endDate) delegation.endDate = endDate;
    await delegation.save();
    res.json(delegation);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;