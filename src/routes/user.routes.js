const express = require('express');
const passport = require('passport');
const userController = require('../controllers/user.controller');
const router = express.Router();

// @route   GET /api/user/profile
// @desc    Get user profile data
// @access  Private
router.get(
  '/profile',
  passport.authenticate('jwt', { session: false }),
  userController.getProfile
);

module.exports = router;
