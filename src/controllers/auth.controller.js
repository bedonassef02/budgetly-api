const jwt = require('jsonwebtoken');
const authService = require('../services/auth.service');

exports.register = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const newUser = await authService.registerUser(email, password);

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: newUser.id,
        email: newUser.email,
      },
    });
  } catch (error) {
    next(error); // Pass to global error handler
  }
};

exports.login = (req, res, next) => {
  // Passport local strategy has already authenticated the user.
  // We just need to generate and send the token and user info.
  const payload = { id: req.user.id, email: req.user.email };

  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

  res.json({
    message: 'Logged in successfully',
    token: `Bearer ${token}`,
    user: {
      id: req.user.id,
      email: req.user.email,
    },
  });
};
