const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

exports.register = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already in use.' }); // 409 Conflict
    }

    const newUser = await User.create({ email, password });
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