const express = require('express');
const passport = require('passport');
const accountController = require('../controllers/account.controller');
const validate = require('../middleware/validate');
const { accountRules } = require('../validators/account.validator');
const router = express.Router();

// @route   GET /api/accounts
// @desc    Get all accounts for the authenticated user
// @access  Private
router.get('/', passport.authenticate('jwt', { session: false }), accountController.getAccounts);

// @route   POST /api/accounts
// @desc    Create a new account
// @access  Private
router.post(
  '/',
  passport.authenticate('jwt', { session: false }),
  accountRules(),
  validate,
  accountController.createAccount,
);

// @route   GET /api/accounts/:id
// @desc    Get a specific account by ID
// @access  Private
router.get(
  '/:id',
  passport.authenticate('jwt', { session: false }),
  accountController.getAccountById,
);

// @route   PUT /api/accounts/:id
// @desc    Update an account
// @access  Private
router.put(
  '/:id',
  passport.authenticate('jwt', { session: false }),
  accountRules(),
  validate,
  accountController.updateAccount,
);

// @route   DELETE /api/accounts/:id
// @desc    Delete an account
// @access  Private
router.delete(
  '/:id',
  passport.authenticate('jwt', { session: false }),
  accountController.deleteAccount,
);

module.exports = router;
