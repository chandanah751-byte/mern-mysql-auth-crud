const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getItems,
  getItem,
  createItem,
  updateItem,
  deleteItem,
  getStats
} = require('../controllers/itemController');

// All routes are protected
router.use(auth); 

router.get('/stats', getStats);
router.get('/', getItems);
router.get('/:id', getItem);
router.post('/', createItem);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);

module.exports = router;