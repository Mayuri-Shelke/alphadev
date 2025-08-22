const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateRegister, validateLogin, checkValidationResult } = require('../middleware/validationMiddleware');

// Registration route
router.post(
  '/register',
  validateRegister,
  checkValidationResult,
  authController.registerUser
);

// Login route
router.post(
  '/login',
  validateLogin,
  checkValidationResult,
  authController.loginUser
);

module.exports = router;