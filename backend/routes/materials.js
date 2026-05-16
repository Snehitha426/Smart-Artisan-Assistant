// routes/materials.js — Material inventory routes
const express = require('express');
const router = express.Router();
const { create, getAll, update, remove } = require('../controllers/materialsController');
const auth = require('../middleware/auth');

router.post('/', auth, create);
router.get('/', auth, getAll);
router.put('/:id', auth, update);
router.delete('/:id', auth, remove);

module.exports = router;
