const express = require('express');
const rateLimit = require('express-rate-limit');
const { requireAuth } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { updateProfile, deleteAccount } = require('../controllers/usersController');
const { updateProfileRules } = require('../validators/users');

const router = express.Router();

const profileLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  message: { error: 'Too many failed attempts. Please try again in 15 minutes.' },
});

router.use(requireAuth);

router.patch('/me', profileLimiter, updateProfileRules, validate, updateProfile);
router.delete('/me', deleteAccount);

module.exports = router;
