const express = require('express');
const passport = require('passport');
const authController = require('../controllers/auth.controller');
const { registerRules, loginRules } = require('../validators/auth.validator');
const validate = require('../middleware/validate');
const { authLimiter } = require('../middleware/rateLimiter');
const { UnauthorizedError } = require('../utils/errors'); // Import UnauthorizedError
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
  (req, res, next) => {
    passport.authenticate('local', { session: false }, (err, user, info) => {
      if (err) {
        return next(err);
      }
      if (!user) {
        // Authentication failed (e.g., incorrect email/password)
        return next(new UnauthorizedError(info.message || 'Authentication failed')); // Use UnauthorizedError
      }
      // If authentication successful, proceed to login controller
      req.logIn(user, { session: false }, (err) => {
        if (err) {
          return next(err);
        }
        next();
      });
    })(req, res, next);
  },
  authController.login,
);

module.exports = router;
