// routes/production.js — Production CRUD routes
const express = require('express');
const router = express.Router();
const { create, getAll, update, remove } = require('../controllers/productionController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', auth, upload.single('image'), create);
router.get('/', auth, getAll);
router.put('/:id', auth, upload.single('image'), update);
router.delete('/:id', auth, remove);

module.exports = router;
