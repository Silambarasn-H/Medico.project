const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    specialization: {
        type: String,
        required: [true, 'Please add a specialization']
    },
    experience: {
        type: Number,
        required: [true, 'Please add experience years']
    },
    fees: {
        type: Number,
        required: [true, 'Please add consultation fees']
    },
    education: {
        type: String,
        required: [true, 'Please add education details']
    },
    about: {
        type: String,
        required: [true, 'Please add about section']
    },
    availableSlots: [
        {
            day: String,
            startTime: String,
            endTime: String
        }
    ],
    rating: {
        type: Number,
        default: 0
    },
    numReviews: {
        type: Number,
        default: 0
    },
    isAvailable: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Doctor', doctorSchema);
