const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, 
    enum: ['Electronics', 'Clothing', 'Home', 'Beauty', 'Sports'] },
  stockQuantity: { type: Number, required: true },
  description: { type: String },
}); 

module.exports = mongoose.model('Product', productSchema);
