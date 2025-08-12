const { body } = require('express-validator');

const createAccountRules = () => [
  body('accountName', 'Account name is required').not().isEmpty().trim().escape(),
  body('accountType', 'Account type is required').not().isEmpty().trim().escape(),
  body('balance', 'Balance must be a number').isFloat(),
];

module.exports = {
  createAccountRules,
};
