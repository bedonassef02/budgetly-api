const { body } = require('express-validator');

const accountRules = () => [
  body('accountName', 'Account name is required').not().isEmpty().trim().escape(),
  body('accountType', 'Account type is required').not().isEmpty().trim().escape(),
  body('balance', 'Balance must be a number').isFloat(),
];

module.exports = {
  accountRules,
};
