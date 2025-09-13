import mongoose from 'mongoose';

const discountSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  percentage: {
    type: Number,
    required: true
  },
  condition: String, // e.g., "seasonal", "usage-based"
  validTill: Date
}, {
  timestamps: true
});

const Discount = mongoose.model('Discount', discountSchema);

export default Discount;
