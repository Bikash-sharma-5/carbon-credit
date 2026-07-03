const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  name: String,
  location: String,
  area: Number,
  status: { type: String, default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
