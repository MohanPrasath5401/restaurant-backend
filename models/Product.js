const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'A product must have a name'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'A product must have a description'],
        trim: true
    },
    price: {
        type: Number,
        required: [true, 'A product must have a price'],
        min: [0, 'Price cannot be negative']
    },
    image: {
        type: String,
        required: [true, 'A product must have an image']
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Add a virtual property for the full image URL
productSchema.virtual('imageUrl').get(function() {
    if (this.image) {
        return `http://localhost:5000${this.image}`;
    }
    return null;
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;