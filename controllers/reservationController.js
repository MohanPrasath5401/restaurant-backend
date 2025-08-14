const Reservation = require('../models/Reservation');

// Controller for a logged-in user to create a new reservation
exports.createReservation = async (req, res) => {
  try {
    const { numberOfGuests, reservationDate, specialRequest } = req.body;

    // The user's ID comes from the 'protect' middleware
    const userId = req.user.id;

    const newReservation = await Reservation.create({
      user: userId,
      numberOfGuests,
      reservationDate,
      specialRequest,
    });

    res.status(201).json({
      status: 'success',
      message: 'Your reservation request has been sent and is pending confirmation.',
      data: {
        reservation: newReservation,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: 'fail',
      message: 'Failed to create reservation.',
      error: error.message,
    });
  }
};

// Controller for a logged-in user to view their own reservations
exports.getMyReservations = async (req, res) => {
  try {
    // Find all reservations belonging to the current user
    const reservations = await Reservation.find({ user: req.user.id });

    res.status(200).json({
      status: 'success',
      results: reservations.length,
      data: {
        reservations,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: 'fail',
      message: 'Failed to fetch reservations.',
      error: error.message,
    });
  }
};

// Controller for admin to get all reservations
exports.getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find().populate('user', 'name email');

    res.status(200).json({
      status: 'success',
      results: reservations.length,
      data: {
        reservations,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: 'fail',
      message: 'Failed to fetch reservations.',
      error: error.message,
    });
  }
};

exports.updateReservationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const reservation = await Reservation.findByIdAndUpdate(req.params.id, { status }, {
      new: true,
      runValidators: true
    });

    if (!reservation) {
      return res.status(404).json({ status: 'fail', message: 'No reservation found with that ID' });
    }

    res.status(200).json({ status: 'success', data: { reservation } });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};