import User from '../models/User.js';
import path from 'path';
import { fileURLToPath } from 'url';

// ES module fix for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ===== GET USER PROFILE =====
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password -otp -otpExpires');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // ✅ Set default avatar if missing
    if (!user.profilePicture || user.profilePicture.trim() === '') {
      user.profilePicture = '/uploads/default-avatar.png';
    }

    res.status(200).json(user);
  } catch (error) {
    console.error('Get Profile Error:', error);
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// ===== UPDATE USER PROFILE =====
export const updateProfile = async (req, res) => {
  try {
    const { name, about } = req.body;
    let profilePicture = '';

    // ✅ If user uploads a new file
    if (req.file) {
      profilePicture = `/uploads/${req.file.filename}`;
    }

    const updateData = { name, about };

    // ✅ Only update picture if a new file is uploaded
    if (profilePicture) {
      updateData.profilePicture = profilePicture;
    }

    let updatedUser = await User.findByIdAndUpdate(req.user.id, updateData, {
      new: true,
    }).select('-password -otp -otpExpires');

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // ✅ If no image in DB, use default avatar
    if (!updatedUser.profilePicture || updatedUser.profilePicture.trim() === '') {
      updatedUser.profilePicture = '/uploads/default-avatar.png';
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error('Update Profile Error:', error);
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};
