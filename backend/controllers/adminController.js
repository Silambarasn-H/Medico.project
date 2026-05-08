const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
exports.getStats = async (req, res) => {
    try {
        const doctorsCount = await Doctor.countDocuments();
        const patientsCount = await User.countDocuments({ role: 'patient' });
        const appointmentsCount = await Appointment.countDocuments();
        const totalRevenue = await Appointment.aggregate([
            { $match: { status: 'completed' } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);

        res.json({
            doctors: doctorsCount,
            patients: patientsCount,
            appointments: appointmentsCount,
            revenue: totalRevenue.length > 0 ? totalRevenue[0].total : 0
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a doctor
// @route   POST /api/admin/add-doctor
// @access  Private/Admin
exports.addDoctor = async (req, res) => {
    const { name, email, password, specialization, experience, fees, education, about } = req.body;

    try {
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: 'User already exists' });

        const user = await User.create({
            name,
            email,
            password,
            role: 'doctor'
        });

        const doctor = await Doctor.create({
            user: user._id,
            specialization,
            experience,
            fees,
            education,
            about
        });

        res.status(201).json({ user, doctor });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all appointments
// @route   GET /api/admin/appointments
// @access  Private/Admin
exports.getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find()
            .populate('patient', 'name image')
            .populate({
                path: 'doctor',
                populate: { path: 'user', select: 'name image' }
            });
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
