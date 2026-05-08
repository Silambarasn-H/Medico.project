# Installation Guide

Follow these steps to set up the MediConnect platform on your local machine.

## Prerequisites
- Node.js installed (v16+)
- MongoDB Atlas account or local MongoDB
- Cloudinary account for image storage

## Step 1: Clone and Extract
Extract the project files to your desired workspace.

## Step 2: Backend Setup
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   - Rename `.env` (if needed) and fill in your MongoDB URI, JWT Secret, and Cloudinary credentials.
4. Start the backend server:
   ```bash
   npm start
   ```
   The server should run on `http://localhost:5000`.

## Step 3: Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The app should be available at `http://localhost:5173`.

## Step 4: Admin Access
By default, you can register as a patient. To create an admin:
1. Register a user via the UI.
2. Manually change the `role` to `admin` in your MongoDB collection for that user.
3. Login again to access admin features.

## Troubleshooting
- **Database Connection:** Ensure your IP is whitelisted in MongoDB Atlas.
- **Image Uploads:** Verify Cloudinary credentials are correct in the backend `.env`.
- **CORS Errors:** Check that `FRONTEND_URL` in backend `.env` matches your frontend's port.
