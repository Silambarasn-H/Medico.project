const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');

// Placeholder for patient specific routes if any (most are in auth or appointments)
router.get('/dashboard', protect, authorize('patient'), (req, res) => {
    res.json({ message: 'Patient dashboard' });
});

module.exports = router;
