exports.getProfile = (req, res) => {
  // req.user is populated by Passport's JWT strategy
  res.json({
    message: 'User profile data',
    user: {
      id: req.user.id,
      email: req.user.email,
    },
  });
};
