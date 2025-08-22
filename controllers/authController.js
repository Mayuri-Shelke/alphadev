const asyncHandler = require('express-async-handler');
const authService = require('../services/authService');

// @desc    Register new user
// @route   POST /auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userData = await authService.registerUser({ name, email, password });
    res.status(201).json(userData);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @desc    Authenticate user & get token
// @route   POST /auth/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  try {
    const userData = await authService.loginUser({ email, password });
    res.json(userData);
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
});

module.exports = {
  registerUser,
  loginUser,
};