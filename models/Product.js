
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  // LAB 13 BONUS: Name validation
  name: {
    type: String,
    required: true,
    minlength: [3, 'Product name must be at least 3 characters']
  },

  // LAB 13 PART 5: Price validation
  price: {
    type: Number,
    required: true,
    min: [1, 'Price must be at least $1'],
    max: [10000, 'Price cannot exceed $10,000']
  },

  category: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Product', productSchema);
