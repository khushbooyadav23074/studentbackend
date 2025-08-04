import express from 'express';
import {
  register,
  login,
  forgotPassword,
  verifyOtp,
} from '../controllers/authController.js';

const router = express.Router();

// Register
router.post('/register', register);

// Login
router.post('/login', login);

// Forgot password → send OTP
router.post('/forgot-password', forgotPassword);

// Verify OTP & reset password
router.post('/verify-otp', verifyOtp);

export default router;
