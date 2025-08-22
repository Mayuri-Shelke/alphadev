const asyncHandler = require('express-async-handler');
const userService = require('../services/userService');

// @desc    Get logged-in user profile
// @route   GET /users/me
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
  try {
    const user = await userService.getUserProfile(req.user._id);
    res.json(user);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

module.exports = {
  getUserProfile,
};