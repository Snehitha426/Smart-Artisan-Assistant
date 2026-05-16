// models/Material.js — Material inventory tracking schema
const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  materialName: {
    type: String,
    required: [true, 'Material name is required'],
    trim: true,
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: 0,
  },
  cost: {
    type: Number,
    required: [true, 'Cost is required'],
    min: 0,
  },
  supplier: {
    type: String,
    default: '',
    trim: true,
  },
  datePurchased: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

module.exports = mongoose.model('Material', materialSchema);
