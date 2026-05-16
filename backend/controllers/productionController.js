// controllers/productionController.js — Production CRUD operations
const Production = require('../models/Production');

// POST /api/production — Add a new production entry
exports.create = async (req, res) => {
  try {
    const { productName, quantity, materials, date, notes } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const entry = await Production.create({
      userId: req.user._id,
      productName,
      quantity,
      materials,
      date: date || Date.now(),
      image,
      notes,
    });

    res.status(201).json(entry);
  } catch (error) {
    console.error('Production Create Error:', error);
    res.status(500).json({ message: error.message });
  }
};

// GET /api/production — Get all production entries for user
exports.getAll = async (req, res) => {
  try {
    const { search, startDate, endDate } = req.query;
    const query = { userId: req.user._id };

    // Search filter
    if (search) {
      query.productName = { $regex: search, $options: 'i' };
    }

    // Date range filter
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const entries = await Production.find(query).sort({ date: -1 });
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/production/:id — Update a production entry
exports.update = async (req, res) => {
  try {
    const entry = await Production.findOne({ _id: req.params.id, userId: req.user._id });

    if (!entry) {
      return res.status(404).json({ message: 'Production entry not found' });
    }

    const { productName, quantity, materials, date, notes } = req.body;
    if (productName) entry.productName = productName;
    if (quantity !== undefined) entry.quantity = quantity;
    if (materials !== undefined) entry.materials = materials;
    if (date) entry.date = date;
    if (notes !== undefined) entry.notes = notes;
    if (req.file) entry.image = `/uploads/${req.file.filename}`;

    await entry.save();
    res.json(entry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/production/:id — Delete a production entry
exports.remove = async (req, res) => {
  try {
    const entry = await Production.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

    if (!entry) {
      return res.status(404).json({ message: 'Production entry not found' });
    }

    res.json({ message: 'Production entry deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
