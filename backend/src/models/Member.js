const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'] },
  email: { type: String, required: [true, 'Email is required'], unique: true },
  phone: { type: String },
  membershipType: {
    type: String,
    enum: ['basic', 'premium', 'platinum'],
    default: 'basic',
  },
});

module.exports = mongoose.model('Member', memberSchema);
