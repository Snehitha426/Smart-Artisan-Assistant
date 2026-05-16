// controllers/aiController.js — Groq AI chatbot and image analysis
const Groq = require('groq-sdk');
const AIHistory = require('../models/AIHistory');
const fs = require('fs');
const path = require('path');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// System prompt for artisan assistant
const SYSTEM_PROMPT = `You are an expert artisan assistant helping small-scale workers improve production quality, pricing strategy, materials, and business growth. Provide short, practical, beginner-friendly advice. 

When giving advice:
- Be specific and actionable
- Use simple language
- Consider budget constraints
- Suggest both immediate and long-term improvements
- Include pricing guidance when relevant
- Be encouraging and supportive`;

// POST /api/ai/chat — Chatbot conversation
exports.chat = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ message: 'Prompt is required' });
    }

    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.7,
      max_tokens: 1024,
    });

    const response = completion.choices[0]?.message?.content || 'Sorry, I could not generate a response.';

    // Save to history
    await AIHistory.create({
      userId: req.user._id,
      prompt,
      response,
      type: 'chat',
    });

    res.json({ response });
  } catch (error) {
    console.error('AI Chat Error:', error);
    res.status(500).json({ message: 'Failed to get AI response. Please try again.' });
  }
};

// POST /api/ai/image-analysis — Analyze uploaded image
exports.imageAnalysis = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Image is required' });
    }

    // Read image and convert to base64
    const imagePath = req.file.path;
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');
    const mimeType = req.file.mimetype;

    const imagePrompt = `Analyze this artisan product image and provide:
1. **Estimated Price Range**: Give a realistic price range in Indian Rupees (₹)
2. **Detected Issues**: List any quality issues like uneven finishing, color mismatch, weak stitching, surface defects etc.
3. **Quality Score**: Rate the product quality from 1-10
4. **Suggestions**: Provide specific improvement suggestions

Format your response clearly with these sections.`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: imagePrompt },
            {
              type: 'image_url',
              image_url: { url: `data:${mimeType};base64,${base64Image}` },
            },
          ],
        },
      ],
      model: 'llama-3.2-11b-vision-preview',
      temperature: 0.5,
      max_tokens: 1024,
    });

    const response = completion.choices[0]?.message?.content || 'Sorry, I could not analyze the image.';

    // Save to history
    await AIHistory.create({
      userId: req.user._id,
      prompt: 'Image analysis request',
      response,
      type: 'image',
    });

    res.json({
      response,
      imagePath: `/uploads/${req.file.filename}`,
    });
  } catch (error) {
    console.error('Image Analysis Error:', error);
    res.status(500).json({ message: 'Failed to analyze image. Please try again.' });
  }
};

// GET /api/ai/history — Get AI conversation history
exports.getHistory = async (req, res) => {
  try {
    const history = await AIHistory.find({ userId: req.user._id })
      .sort({ date: -1 })
      .limit(50);
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
