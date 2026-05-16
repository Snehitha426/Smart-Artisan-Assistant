// routes/ai.js — AI chatbot and image analysis routes
const express = require('express');
const router = express.Router();
const { chat, imageAnalysis, getHistory } = require('../controllers/aiController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/chat', auth, chat);
router.post('/image-analysis', auth, upload.single('image'), imageAnalysis);
router.get('/history', auth, getHistory);

module.exports = router;
