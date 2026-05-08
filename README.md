# MediConnect – Hospital Appointment Booking Platform

MediConnect is a production-ready, full-stack hospital appointment booking system built using the MERN stack (MongoDB, Express.js, React.js, Node.js). It features separate modules for Patients, Doctors, and Admins, providing a seamless healthcare management experience.

## Features

### 1. Authentication & Security
- Secure JWT-based authentication.
- Role-Based Access Control (RBAC).
- Password hashing with bcrypt.
- Profile image uploads via Multer and Cloudinary.

### 2. Patient Module
- Book appointments with preferred doctors.
- Filter doctors by specialization.
- View appointment history and status.
- Manage personal profile.

### 3. Doctor Module
- Manage professional profile (specialization, experience, fees, etc.).
- View and manage patient appointments.
- Dashboard with availability slots.

### 4. Admin Module
- Dashboard with system-wide analytics.
- Add and manage doctor accounts.
- Monitor all appointments and user activity.

## Tech Stack

- **Frontend:** React.js, Tailwind CSS, Framer Motion, Lucide React, Axios.
- **Backend:** Node.js, Express.js, JWT, Multer, Cloudinary, Nodemailer.
- **Database:** MongoDB (Mongoose).

## Getting Started

Follow the instructions in [InstallationGuide.md](./InstallationGuide.md) to set up the project locally.

## Environment Variables

### Backend (`/backend/.env`)
```
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret
CLOUDINARY_CLOUD_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
FRONTEND_URL=http://localhost:5173
```

### Frontend (`/frontend/.env`)
```
VITE_BACKEND_URL=http://localhost:5000
```

## License
MIT License
