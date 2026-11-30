const express = require('express');
const rateLimit = require('express-rate-limit');
const { signup, login, getCurrentUser, logout } = require('../controllers/authController');
const validate = require('../middleware/validate');
const { signupRules, loginRules } = require('../validators/auth');

const router = express.Router();

const signupLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 20,
  message: { error: 'Too many new accounts from this device. Please try again later.' },
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true,
  message: { error: 'Too many failed login attempts. Please try again in 15 minutes.' },
});

router.post('/signup', signupLimiter, signupRules, validate, signup);
router.post('/login', loginLimiter, loginRules, validate, login);
router.get('/me', getCurrentUser);
router.post('/logout', logout);

module.exports = router;
