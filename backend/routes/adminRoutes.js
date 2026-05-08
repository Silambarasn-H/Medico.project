const express = require('express');
const router = express.Router();
const { getStats, addDoctor, getAllAppointments } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);
router.use(authorize('admin'));

router.get('/stats', getStats);
router.post('/add-doctor', addDoctor);
router.get('/appointments', getAllAppointments);

module.exports = router;
