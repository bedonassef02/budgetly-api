const { validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }

  const extractedErrors = [];
  errors.array().map((err) => {
    const paramName = err.path || err.param || 'field';
    extractedErrors.push({ [paramName]: err.msg });
  });

  return res.status(422).json({
    errors: extractedErrors,
  });
};

module.exports = validate;
