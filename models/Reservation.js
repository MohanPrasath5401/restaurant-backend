const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User', // Creates a reference to the User model
    required: [true, 'A reservation must belong to a user.'],
  },
  numberOfGuests: {
    type: Number,
    required: [true, 'Please specify the number of guests.'],
    min: 1,
  },
  reservationDate: {
    type: Date,
    required: [true, 'Please specify the reservation date and time.'],
  },
  specialRequest: {
    type: String,
    trim: true,
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Cancelled'], // Reservation can have one of these statuses
    default: 'Pending',
  },
}, { timestamps: true });

// Populate the 'user' field with name and email when a reservation is queried
reservationSchema.pre(/^find/, function(next) {
  this.populate({
    path: 'user',
    select: 'name email',
  });
  next();
});

exports.getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find(); // Find all, no filter
    res.status(200).json({ status: 'success', results: reservations.length, data: { reservations } });
  } catch (error) {
    res.status(500).json({ status: 'fail', message: 'Failed to fetch all reservations.', error: error.message });
  }
};

// FOR ADMINS: Update a reservation's status (e.g., to 'Confirmed' or 'Cancelled')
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

const Reservation = mongoose.model('Reservation', reservationSchema);

module.exports = Reservation;