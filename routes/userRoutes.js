const express = require('express');
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// IMPORTANT: This middleware will be applied to all routes defined after this line
router.use(authMiddleware.protect);

router.get('/profile', userController.getProfile);
router.patch('/profile', userController.updateProfile); // Using PATCH is conventional for partial updates

module.exports = router;