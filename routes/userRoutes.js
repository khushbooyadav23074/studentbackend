import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getProfile, updateProfile } from '../controllers/userController.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

// GET: Fetch user profile
// PUT: Update profile info & profile picture
router
  .route('/profile')
  .get(protect, getProfile)
  .put(protect, upload.single('profilePicture'), updateProfile);

export default router;
