// backend/controllers/orderController.js

const Order = require('../models/Order');
const Cart = require('../models/Cart');

// Note: mongoose is no longer needed here since we are not using transactions
// const mongoose = require('mongoose');

// Create order from cart (Checkout)
exports.createOrderFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { paymentMethod } = req.body;

    if (!paymentMethod || !['card', 'upi', 'cod'].includes(paymentMethod)) {
      return res.status(400).json({ message: 'Invalid payment method' });
    }

    // Find the cart. NO .session() call needed.
    const cart = await Cart.findOne({ user: userId }).populate('items.product');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cannot place an order with an empty cart.' });
    }

    const totalAmount = cart.items.reduce((acc, item) => {
      if (item.product) {
        return acc + item.product.price * item.quantity;
      }
      return acc;
    }, 0);

    const orderItems = cart.items
      .filter(item => item.product)
      .map(item => ({
        product: item.product.toObject(),
        quantity: item.quantity,
      }));

    // Create the order. NO session option needed.
    const newOrder = await Order.create({
      user: userId,
      items: orderItems,
      totalAmount: totalAmount,
      paymentMethod: paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'Pending' : 'Paid',
    });
    
    // Delete the user's cart after the order is successfully created
    await Cart.findByIdAndDelete(cart._id);
    
    // Send the success response
    res.status(201).json({ 
      status: 'success', 
      message: 'Order placed successfully!',
      data: {
        orderId: newOrder.orderId,
        total: newOrder.totalAmount.toFixed(2)
      }
    });

  } catch (error) {
    // This will catch errors if Order.create or Cart.findByIdAndDelete fails
    console.error("ORDER CREATION FAILED:", error);
    res.status(500).json({ status: 'fail', message: 'Order placement failed. Please try again later.' });
  }
};


// Get user's order history
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    
    res.status(200).json({ 
      status: 'success', 
      results: orders.length, 
      data: { orders } 
    });
  } catch (error) {
    res.status(500).json({ status: 'fail', message: 'Failed to retrieve your orders.' });
  }
};