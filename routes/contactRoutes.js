const express = require('express');
const contactController = require('../controllers/contactController');

const router = express.Router();

// This route is public, anyone can send a message
router.post('/', contactController.submitContactForm);

module.exports = router;