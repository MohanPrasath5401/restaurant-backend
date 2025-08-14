const User = require('../models/User');

// Utility function to filter allowed fields for update
const filterObj = (obj, ...allowedFields) => {
  const newObj = {};
  Object.keys(obj).forEach(el => {
    if (allowedFields.includes(el)) newObj[el] = obj[el];
  });
  return newObj;
};

// Get current user's profile
exports.getProfile = (req, res) => {
  // The user is available from the 'protect' middleware (req.user)
  res.status(200).json({
    status: 'success',
    data: {
      user: req.user,
    },
  });
};

// Update user profile data (excluding name, email, number)
exports.updateProfile = async (req, res) => {
  try {
    // As per requirements, users cannot update name, email, or number here.
    // We will filter the req.body to prevent this.
    // Let's assume you add fields like 'address' or 'bio' to your User model later.
    const filteredBody = filterObj(req.body, 'address', 'bio'); 

    const updatedUser = await User.findByIdAndUpdate(req.user.id, filteredBody, {
      new: true, // Return the new, updated document
      runValidators: true, // Run schema validators on update
    });

    res.status(200).json({
      status: 'success',
      data: {
        user: updatedUser,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong', error: error.message });
  }
};