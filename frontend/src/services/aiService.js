// src/services/aiService.js — AI chatbot and image analysis API calls
import api from './api';

export const aiService = {
  chat: (prompt) => api.post('/ai/chat', { prompt }),
  imageAnalysis: (formData) => api.post('/ai/image-analysis', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getHistory: () => api.get('/ai/history'),
};
