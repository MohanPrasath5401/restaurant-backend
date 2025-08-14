// backend/scripts/createAdmin.js

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// --- THE FIX IS ON THIS LINE ---
// We remove the incorrect path. dotenv will now correctly look for the .env file
// in the 'backend' directory, because that's where the script is run from.
dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Database connected successfully for script execution.');

    const adminEmail = 'admin@restaurant.com';
    const adminPassword = 'adminpassword123';

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      console.log('Admin user with this email already exists.');
      return; // Exit if admin exists and prevent disconnect error
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 12);

    await User.create({
      name: 'Admin',
      email: adminEmail,
      number: '0000000000', // Dummy number for admin
      password: adminPassword,
      role: 'admin',
    });

    console.log('✅ Admin user created successfully!');
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Password: ${adminPassword}`);

  } catch (error) {
    console.error('❌ Error creating admin user:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Database connection closed.');
  }
};

// Run the function
createAdmin();