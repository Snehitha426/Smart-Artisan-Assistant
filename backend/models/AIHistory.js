// models/AIHistory.js — AI conversation history schema
const mongoose = require('mongoose');

const aiHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  prompt: {
    type: String,
    required: true,
  },
  response: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['chat', 'image'],
    default: 'chat',
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('AIHistory', aiHistorySchema);
