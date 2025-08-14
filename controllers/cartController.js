const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Get user's cart
exports.getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart) {
      cart = await Cart.create({ user: req.user.id }); // Create cart if it doesn't exist
    }
    res.status(200).json({ status: 'success', data: { cart } });
  } catch (error) {
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

// Add item to cart
exports.addItemToCart = async (req, res) => {
  const { productId } = req.body;
  const userId = req.user.id;

  const quantity = 1;

  try {
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found !!' });
    }

    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = await Cart.create({ user: userId });
    }

    const itemIndex = cart.items.findIndex(p => p.product.equals(productId));
    if (itemIndex > -1) {
      // Product exists in cart, update quantity
      cart.items[itemIndex].quantity += quantity;
    } else {
      // Product does not exist in cart, add new item
      cart.items.push({ product: productId, quantity });
    }
    await cart.save();
    const populatedCart = await cart.populate('items.product');
    res.status(200).json({ status: 'success', data: { cart: populatedCart } });
  } catch (error) {
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

// Remove item from cart
exports.removeItemFromCart = async (req, res) => {
    const { productId } = req.params;
    try {
        const cart = await Cart.findOne({ user: req.user.id });
        cart.items = cart.items.filter(item => !item.product.equals(productId));
        await cart.save();
        const populatedCart = await cart.populate('items.product');
        res.status(200).json({ status: 'success', data: { cart: populatedCart } });
    } catch (error) {
        res.status(500).json({ status: 'fail', message: error.message });
    }
};