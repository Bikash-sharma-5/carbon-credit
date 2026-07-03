const mongoose = require('mongoose');

const tokenSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  amount: Number,
  txHash: String
}, { timestamps: true });

module.exports = mongoose.model('Token', tokenSchema);
