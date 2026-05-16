// controllers/materialsController.js — Material inventory management
const Material = require('../models/Material');

// POST /api/materials — Add a new material
exports.create = async (req, res) => {
  try {
    const { materialName, quantity, cost, supplier, datePurchased } = req.body;

    const material = await Material.create({
      userId: req.user._id,
      materialName,
      quantity,
      cost,
      supplier,
      datePurchased: datePurchased || Date.now(),
    });

    res.status(201).json(material);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/materials — Get all materials for user (with low-stock warnings)
exports.getAll = async (req, res) => {
  try {
    const materials = await Material.find({ userId: req.user._id }).sort({ createdAt: -1 });

    // Add low-stock warning flag (quantity < 5)
    const materialsWithWarnings = materials.map((m) => ({
      ...m.toObject(),
      lowStock: m.quantity < 5,
    }));

    res.json(materialsWithWarnings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/materials/:id — Update a material
exports.update = async (req, res) => {
  try {
    const material = await Material.findOne({ _id: req.params.id, userId: req.user._id });

    if (!material) {
      return res.status(404).json({ message: 'Material not found' });
    }

    const { materialName, quantity, cost, supplier, datePurchased } = req.body;
    if (materialName) material.materialName = materialName;
    if (quantity !== undefined) material.quantity = quantity;
    if (cost !== undefined) material.cost = cost;
    if (supplier !== undefined) material.supplier = supplier;
    if (datePurchased) material.datePurchased = datePurchased;

    await material.save();
    res.json(material);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/materials/:id — Delete a material
exports.remove = async (req, res) => {
  try {
    const material = await Material.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

    if (!material) {
      return res.status(404).json({ message: 'Material not found' });
    }

    res.json({ message: 'Material deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
