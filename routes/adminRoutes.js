// backend/routes/adminRoutes.js

const express = require('express');
const productController = require('../controllers/productController');
const reservationController = require('../controllers/reservationController');
const { protect, restrictTo } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

// ALL routes in this file are for admins only.
// First, check if logged in, THEN check if they have the 'admin' role.
router.use(protect, restrictTo('admin'));

// Product Management Routes for Admin
router.route('/products')
    .post(upload, productController.createProduct); // Create a new product with image upload

// Reservation Management Routes for Admin
router.route('/reservations')
    .get(reservationController.getAllReservations); // Get all reservations

router.route('/reservations/:id')
    .patch(reservationController.updateReservationStatus); // Update a reservation status

module.exports = router;