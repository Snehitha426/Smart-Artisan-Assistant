// models/Production.js — Production tracking schema
const mongoose = require('mongoose');

const productionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  productName: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: 0,
  },
  materials: {
    type: String,
    default: '',
  },
  date: {
    type: Date,
    default: Date.now,
  },
  image: {
    type: String,
    default: null,
  },
  notes: {
    type: String,
    default: '',
  },
}, { timestamps: true });

module.exports = mongoose.model('Production', productionSchema);
