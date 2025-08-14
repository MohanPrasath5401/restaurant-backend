const Contact = require('../models/Contact');

// Controller to handle new contact form submission
exports.submitContactForm = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const newContactMessage = await Contact.create({
      name,
      email,
      message,
    });

    res.status(201).json({
      status: 'success',
      message: 'Your message has been received. We will get back to you shortly.',
      data: {
        contact: newContactMessage,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: 'fail',
      message: 'Something went wrong while submitting the form.',
      error: error.message,
    });
  }
};