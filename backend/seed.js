require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Doctor = require('./models/Doctor');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data (Optional)
        // await User.deleteMany({ role: 'doctor' });
        // await Doctor.deleteMany({});

        const doctorsData = [
            {
                name: 'Dr. Richard James',
                email: 'richard@gmail.com',
                password: 'password123',
                specialization: 'General physician',
                experience: 4,
                fees: 50,
                education: 'MBBS',
                about: 'Dr. Richard has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine and early diagnosis.',
                image: 'https://res.cloudinary.com/dqr6i8vfy/image/upload/v1712217686/doc1_vqc9xm.png'
            },
            {
                name: 'Dr. Emily Larson',
                email: 'emily@gmail.com',
                password: 'password123',
                specialization: 'Gynecologist',
                experience: 3,
                fees: 60,
                education: 'MBBS',
                about: 'Dr. Emily specializes in women\'s reproductive health and has extensive experience in maternal-fetal medicine.',
                image: 'https://res.cloudinary.com/dqr6i8vfy/image/upload/v1712217686/doc2_vqc9xm.png'
            },
            {
                name: 'Dr. Sarah Patel',
                email: 'sarah@gmail.com',
                password: 'password123',
                specialization: 'Dermatologist',
                experience: 5,
                fees: 70,
                education: 'MD - Dermatology',
                about: 'Dr. Sarah is an expert in skin health, focusing on both medical and aesthetic dermatology.',
                image: 'https://res.cloudinary.com/dqr6i8vfy/image/upload/v1712217686/doc3_vqc9xm.png'
            }
        ];

        for (const doc of doctorsData) {
            const user = await User.create({
                name: doc.name,
                email: doc.email,
                password: doc.password,
                role: 'doctor',
                image: doc.image
            });

            await Doctor.create({
                user: user._id,
                specialization: doc.specialization,
                experience: doc.experience,
                fees: doc.fees,
                education: doc.education,
                about: doc.about
            });
        }

        console.log('Dummy doctors seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
