// src/services/productionService.js — Production API calls
import api from './api';

export const productionService = {
  getAll: (params) => api.get('/production', { params }),
  create: (formData) => api.post('/production', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (id, formData) => api.put(`/production/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (id) => api.delete(`/production/${id}`),
};
