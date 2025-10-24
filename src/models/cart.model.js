import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema({
  products: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    }
  }]
}, {
  timestamps: true
});

// Middleware para popular automáticamente los productos
cartSchema.pre(/^find/, function() {
  this.populate('products.product');
});

export default mongoose.model('Cart', cartSchema);
