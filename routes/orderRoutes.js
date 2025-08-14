const express = require('express');
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.use(authMiddleware.protect); // All order routes are protected

router.post('/checkout', orderController.createOrderFromCart);
router.get('/my-orders', orderController.getMyOrders);

module.exports = router;