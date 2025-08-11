const express = require('express');
const passport = require('passport');
const authController = require('../controllers/auth.controller');
const { registerRules, loginRules } = require('../validators/auth.validator');
const validate = require('../middleware/validate');
const { authLimiter } = require('../middleware/rateLimiter'); // New import
const router = express.Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', authLimiter, registerRules(), validate, authController.register);

// @route   POST /api/auth/login
// @desc    Login user and return JWT
// @access  Public
router.post(
  '/login',
  authLimiter,
  loginRules(),
  validate,
  passport.authenticate('local', { session: false }),
  authController.login
);

module.exports = router;