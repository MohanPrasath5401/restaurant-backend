const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const connectDB = require('./config/db');

// Import routes
const adminRoutes = require('./routes/adminRoutes');
const authRoutes = require('./routes/authRoutes'); 
const userRoutes = require('./routes/userRoutes'); 
const contactRoutes = require('./routes/contactRoutes'); 
const reservationRoutes = require('./routes/reservationRoutes');
const productRoutes = require('./routes/productRoutes'); 
const cartRoutes = require('./routes/cartRoutes');       
const orderRoutes = require('./routes/orderRoutes');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Create necessary directories if they don't exist
const publicDir = path.join(__dirname, 'public');
const imagesDir = path.join(publicDir, 'images');
if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
}
if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir);
}

// Connect to Database
connectDB();

// Middleware
app.use(cors({
    origin: 'http://localhost:3000', // Allow frontend origin
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Add this for form data

// Serve static files
app.use('/images', express.static(path.join(__dirname, 'public', 'images')));

// Define a simple route
app.get('/', (req, res) => {
    res.send('Restaurant API is running...');
});

// Use Routes - Order matters! Admin routes should come before regular routes
app.use('/api/admin', adminRoutes); // Admin routes first
app.use('/api/auth', authRoutes); 
app.use('/api/users', userRoutes);
app.use('/api/contact', contactRoutes); 
app.use('/api/reservations', reservationRoutes); 
app.use('/api/products', productRoutes); 
app.use('/api/cart', cartRoutes);         
app.use('/api/orders', orderRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    if (err instanceof multer.MulterError) {
        return res.status(400).json({
            status: 'error',
            message: 'File upload error: ' + err.message
        });
    }
    res.status(500).json({
        status: 'error',
        message: err.message || 'Something went wrong!'
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));