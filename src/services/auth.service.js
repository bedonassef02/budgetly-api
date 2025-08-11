const User = require('../models/user.model');
const { ConflictError } = require('../utils/errors');

class AuthService {
  async registerUser(email, password) {
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictError('Email already in use.');
    }

    const newUser = await User.create({ email, password });
    return newUser;
  }

  async findUserByEmail(email) {
    return await User.findOne({ where: { email } });
  }

  // This method will be used by Passport's local strategy
  async validatePassword(user, password) {
    return await user.isValidPassword(password);
  }
}

module.exports = new AuthService();
