const authController = require('../src/controllers/auth.controller');
const authService = require('../src/services/auth.service');
const jwt = require('jsonwebtoken');

jest.mock('../src/services/auth.service');
jest.mock('jsonwebtoken');

describe('authController', () => {
  let mockReq, mockRes, mockNext;

  beforeEach(() => {
    mockReq = {};
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    mockNext = jest.fn();
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('should register a user and return 201 status', async () => {
      mockReq.body = { email: 'test@example.com', password: 'password123' };
      authService.registerUser.mockResolvedValue({ id: 1, email: 'test@example.com' });

      await authController.register(mockReq, mockRes, mockNext);

      expect(authService.registerUser).toHaveBeenCalledWith('test@example.com', 'password123');
      expect(mockRes.status).toHaveBeenCalledWith(201);
      expect(mockRes.json).toHaveBeenCalledWith({
        message: 'User registered successfully',
        user: {
          id: 1,
          email: 'test@example.com',
        },
      });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should call next with error if registration fails', async () => {
      const error = new Error('Registration failed');
      mockReq.body = { email: 'test@example.com', password: 'password123' };
      authService.registerUser.mockRejectedValue(error);

      await authController.register(mockReq, mockRes, mockNext);

      expect(authService.registerUser).toHaveBeenCalledWith('test@example.com', 'password123');
      expect(mockNext).toHaveBeenCalledWith(error);
      expect(mockRes.status).not.toHaveBeenCalled();
      expect(mockRes.json).not.toHaveBeenCalled();
    });
  });

  describe('login', () => {
    it('should log in a user and return a JWT', () => {
      mockReq.user = { id: 1, email: 'test@example.com' };
      jwt.sign.mockReturnValue('mocked_jwt_token');

      authController.login(mockReq, mockRes, mockNext);

      expect(jwt.sign).toHaveBeenCalledWith(
        { id: 1, email: 'test@example.com' },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      );
      expect(mockRes.json).toHaveBeenCalledWith({
        message: 'Logged in successfully',
        token: 'Bearer mocked_jwt_token',
        user: {
          id: 1,
          email: 'test@example.com',
        },
      });
      expect(mockNext).not.toHaveBeenCalled();
    });

    
  });
});
