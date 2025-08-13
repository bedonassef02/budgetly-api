const AuthService = require('../src/services/auth.service');
const User = require('../src/models/user.model');
const { ConflictError } = require('../src/utils/errors');

// Mock the User model
jest.mock('../src/models/user.model', () => ({
  findOne: jest.fn(),
  create: jest.fn(),
}));

describe('AuthService', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  describe('registerUser', () => {
    it('should register a new user successfully', async () => {
      User.findOne.mockResolvedValue(null); // No existing user
      User.create.mockResolvedValue({ id: 1, email: 'test@example.com' });

      const newUser = await AuthService.registerUser('test@example.com', 'password123');

      expect(User.findOne).toHaveBeenCalledWith({ where: { email: 'test@example.com' } });
      expect(User.create).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      });
      expect(newUser).toEqual({ id: 1, email: 'test@example.com' });
    });

    it('should throw ConflictError if email already exists', async () => {
      User.findOne.mockResolvedValue({ id: 1, email: 'test@example.com' }); // User already exists

      await expect(AuthService.registerUser('test@example.com', 'password123')).rejects.toThrow(
        ConflictError,
      );
      expect(User.findOne).toHaveBeenCalledWith({ where: { email: 'test@example.com' } });
      expect(User.create).not.toHaveBeenCalled();
    });
  });

  describe('findUserByEmail', () => {
    it('should return a user if found', async () => {
      const mockUser = { id: 1, email: 'test@example.com' };
      User.findOne.mockResolvedValue(mockUser);

      const user = await AuthService.findUserByEmail('test@example.com');

      expect(User.findOne).toHaveBeenCalledWith({ where: { email: 'test@example.com' } });
      expect(user).toEqual(mockUser);
    });

    it('should return null if user not found', async () => {
      User.findOne.mockResolvedValue(null);

      const user = await AuthService.findUserByEmail('nonexistent@example.com');

      expect(User.findOne).toHaveBeenCalledWith({ where: { email: 'nonexistent@example.com' } });
      expect(user).toBeNull();
    });
  });

  describe('validatePassword', () => {
    it('should return true for a valid password', async () => {
      const mockUser = {
        isValidPassword: jest.fn().mockResolvedValue(true),
      };

      const isValid = await AuthService.validatePassword(mockUser, 'correctpassword');

      expect(mockUser.isValidPassword).toHaveBeenCalledWith('correctpassword');
      expect(isValid).toBe(true);
    });

    it('should return false for an invalid password', async () => {
      const mockUser = {
        isValidPassword: jest.fn().mockResolvedValue(false),
      };

      const isValid = await AuthService.validatePassword(mockUser, 'wrongpassword');

      expect(mockUser.isValidPassword).toHaveBeenCalledWith('wrongpassword');
      expect(isValid).toBe(false);
    });
  });
});
