const express = require('express');
const cartController = require('../controllers/cartController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.use(authMiddleware.protect); // All cart routes are protected

router.route('/')
  .get(cartController.getCart)
  .post(cartController.addItemToCart);

router.route('/:productId').delete(cartController.removeItemFromCart);

module.exports = router;