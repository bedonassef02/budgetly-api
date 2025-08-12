const accountService = require('../services/account.service');

// @desc    Create a new account
// @route   POST /api/accounts
// @access  Private
async function createAccount(req, res, next) {
  try {
    const account = await accountService.createAccount(req.user.id, req.body);
    res.status(201).json(account);
  } catch (error) {
    next(error);
  }
}

// @desc    Get all accounts for the authenticated user
// @route   GET /api/accounts
// @access  Private
async function getAccounts(req, res, next) {
  try {
    const accounts = await accountService.getAccounts(req.user.id);
    res.json(accounts);
  } catch (error) {
    next(error);
  }
}

// @desc    Get a specific account by ID
// @route   GET /api/accounts/:id
// @access  Private
async function getAccountById(req, res, next) {
  try {
    const account = await accountService.getAccountById(req.user.id, req.params.id);
    res.json(account);
  } catch (error) {
    next(error);
  }
}

// @desc    Update an account
// @route   PUT /api/accounts/:id
// @access  Private
async function updateAccount(req, res, next) {
  try {
    const account = await accountService.updateAccount(req.user.id, req.params.id, req.body);
    res.json(account);
  } catch (error) {
    next(error);
  }
}

// @desc    Delete an account
// @route   DELETE /api/accounts/:id
// @access  Private
async function deleteAccount(req, res, next) {
  try {
    await accountService.deleteAccount(req.user.id, req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createAccount,
  getAccounts,
  getAccountById,
  updateAccount,
  deleteAccount,
};
