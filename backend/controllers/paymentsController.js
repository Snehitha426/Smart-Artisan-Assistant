// controllers/paymentsController.js — Payment tracking and analytics
const Payment = require('../models/Payment');

// POST /api/payments — Add a new payment
exports.create = async (req, res) => {
  try {
    const { customer, amount, status, method, date } = req.body;

    const payment = await Payment.create({
      userId: req.user._id,
      customer,
      amount,
      status: status || 'Pending',
      method: method || 'Cash',
      date: date || Date.now(),
    });

    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/payments — Get all payments with optional status filter
exports.getAll = async (req, res) => {
  try {
    const { status } = req.query;
    const query = { userId: req.user._id };

    if (status) {
      query.status = status;
    }

    const payments = await Payment.find(query).sort({ date: -1 });

    // Calculate analytics
    const allPayments = await Payment.find({ userId: req.user._id });
    const analytics = {
      totalEarnings: allPayments.filter((p) => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0),
      pendingBalance: allPayments.filter((p) => p.status === 'Pending').reduce((sum, p) => sum + p.amount, 0),
      partiallyPaid: allPayments.filter((p) => p.status === 'Partially Paid').reduce((sum, p) => sum + p.amount, 0),
      totalPayments: allPayments.length,
    };

    res.json({ payments, analytics });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/payments/:id — Update a payment
exports.update = async (req, res) => {
  try {
    const payment = await Payment.findOne({ _id: req.params.id, userId: req.user._id });

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    const { customer, amount, status, method, date } = req.body;
    if (customer) payment.customer = customer;
    if (amount !== undefined) payment.amount = amount;
    if (status) payment.status = status;
    if (method) payment.method = method;
    if (date) payment.date = date;

    await payment.save();
    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/payments/:id — Delete a payment
exports.remove = async (req, res) => {
  try {
    const payment = await Payment.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    res.json({ message: 'Payment deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
