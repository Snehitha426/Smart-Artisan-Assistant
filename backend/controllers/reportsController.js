// controllers/reportsController.js — Report generation with analytics
const Production = require('../models/Production');
const Payment = require('../models/Payment');
const Material = require('../models/Material');

// GET /api/reports/weekly — Get weekly report
exports.getWeeklyReport = async (req, res) => {
  try {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    // Weekly production data
    const productions = await Production.find({
      userId: req.user._id,
      date: { $gte: weekAgo, $lte: now },
    }).sort({ date: 1 });

    // Weekly payments
    const payments = await Payment.find({
      userId: req.user._id,
      date: { $gte: weekAgo, $lte: now },
    });

    // Weekly materials
    const materials = await Material.find({
      userId: req.user._id,
      datePurchased: { $gte: weekAgo, $lte: now },
    });

    // Aggregate daily production data for chart
    const dailyProduction = {};
    productions.forEach((p) => {
      const day = p.date.toISOString().split('T')[0];
      dailyProduction[day] = (dailyProduction[day] || 0) + p.quantity;
    });

    const productionChart = Object.entries(dailyProduction).map(([date, quantity]) => ({
      date,
      quantity,
    }));

    // Summary
    const totalProduction = productions.reduce((sum, p) => sum + p.quantity, 0);
    const totalEarnings = payments.filter((p) => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0);
    const totalMaterialCost = materials.reduce((sum, m) => sum + m.cost, 0);

    res.json({
      period: 'weekly',
      startDate: weekAgo.toISOString(),
      endDate: now.toISOString(),
      summary: {
        totalProduction,
        totalEarnings,
        totalMaterialCost,
        profit: totalEarnings - totalMaterialCost,
        productionEntries: productions.length,
        paymentCount: payments.length,
      },
      charts: {
        productionChart,
      },
      productions,
      payments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/reports/monthly — Get monthly report
exports.getMonthlyReport = async (req, res) => {
  try {
    const now = new Date();
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const productions = await Production.find({
      userId: req.user._id,
      date: { $gte: monthAgo, $lte: now },
    }).sort({ date: 1 });

    const payments = await Payment.find({
      userId: req.user._id,
      date: { $gte: monthAgo, $lte: now },
    });

    const materials = await Material.find({
      userId: req.user._id,
      datePurchased: { $gte: monthAgo, $lte: now },
    });

    // Aggregate weekly production data
    const weeklyProduction = {};
    productions.forEach((p) => {
      const weekNum = getWeekNumber(p.date);
      weeklyProduction[weekNum] = (weeklyProduction[weekNum] || 0) + p.quantity;
    });

    const productionChart = Object.entries(weeklyProduction).map(([week, quantity]) => ({
      week: `Week ${week}`,
      quantity,
    }));

    // Payment status distribution
    const paymentStatus = {
      Paid: payments.filter((p) => p.status === 'Paid').length,
      Pending: payments.filter((p) => p.status === 'Pending').length,
      'Partially Paid': payments.filter((p) => p.status === 'Partially Paid').length,
    };

    // Earnings trend by week
    const weeklyEarnings = {};
    payments.forEach((p) => {
      if (p.status === 'Paid') {
        const weekNum = getWeekNumber(p.date);
        weeklyEarnings[weekNum] = (weeklyEarnings[weekNum] || 0) + p.amount;
      }
    });

    const earningsChart = Object.entries(weeklyEarnings).map(([week, amount]) => ({
      week: `Week ${week}`,
      amount,
    }));

    const totalProduction = productions.reduce((sum, p) => sum + p.quantity, 0);
    const totalEarnings = payments.filter((p) => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0);
    const totalMaterialCost = materials.reduce((sum, m) => sum + m.cost, 0);

    res.json({
      period: 'monthly',
      startDate: monthAgo.toISOString(),
      endDate: now.toISOString(),
      summary: {
        totalProduction,
        totalEarnings,
        totalMaterialCost,
        profit: totalEarnings - totalMaterialCost,
        productionEntries: productions.length,
        paymentCount: payments.length,
      },
      charts: {
        productionChart,
        earningsChart,
        paymentStatus,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Helper to get ISO week number
function getWeekNumber(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const week1 = new Date(d.getFullYear(), 0, 4);
  return 1 + Math.round(((d - week1) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7);
}
