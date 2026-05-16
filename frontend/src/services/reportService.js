// src/services/reportService.js — Report API calls
import api from './api';

export const reportService = {
  getWeekly: () => api.get('/reports/weekly'),
  getMonthly: () => api.get('/reports/monthly'),
};
