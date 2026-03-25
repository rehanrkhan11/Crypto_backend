const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema(
  {
    symbol: { type: String, required: true, unique: true },
    amount: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Portfolio', portfolioSchema);
