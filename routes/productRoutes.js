const express = require('express');
const productController = require('../controllers/productController');
const router = express.Router();

// Only GET requests for public access
router.get('/', productController.getAllProducts);

module.exports = router;