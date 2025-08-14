const express = require('express');
const reservationController = require('../controllers/reservationController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All reservation routes should be protected
router.use(authMiddleware.protect);

router
  .route('/')
  .post(reservationController.createReservation)
  .get(reservationController.getMyReservations);

module.exports = router;