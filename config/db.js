const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Mongoose.connect returns a promise, so we await it
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('MongoDB Connected...');
  } catch (err) {
    console.error(err.message);
    // Exit the process with a failure code if we can't connect to the DB
    process.exit(1);
  }
};

// This is the crucial part that fixes your error.
// We are exporting the connectDB function itself.
module.exports = connectDB;