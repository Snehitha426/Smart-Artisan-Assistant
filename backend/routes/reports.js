// routes/reports.js — Report generation routes
const express = require('express');
const router = express.Router();
const { getWeeklyReport, getMonthlyReport } = require('../controllers/reportsController');
const auth = require('../middleware/auth');

router.get('/weekly', auth, getWeeklyReport);
router.get('/monthly', auth, getMonthlyReport);

module.exports = router;
