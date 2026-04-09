const db = require('../config/db');

// GET /api/items — Get all items for logged-in user
const getItems = async (req, res, next) => {
  try {
    const [items] = await db.query(
      'SELECT * FROM items WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    res.status(200).json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

// GET /api/items/:id — Get single item
const getItem = async (req, res, next) => {
  try {
    const [items] = await db.query(
      'SELECT * FROM items WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    if (items.length === 0) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }
    res.status(200).json({ success: true, data: items[0] });
  } catch (error) {
    next(error);
  }
};

// POST /api/items — Create new item
const createItem = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    if (!title) {
      return res.status(400).json({ success: false, message: 'Title is required' });
    }
    const [result] = await db.query(
      'INSERT INTO items (user_id, title, description, status) VALUES (?, ?, ?, ?)',
      [req.user.id, title, description || null, status || 'active']
    );
    res.status(201).json({ success: true, message: 'Item created', data: { id: result.insertId, title, description, status } });
  } catch (error) {
    next(error);
  }
};

// PUT /api/items/:id — Update item
const updateItem = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    const [existing] = await db.query(
      'SELECT * FROM items WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }
    await db.query(
      'UPDATE items SET title = ?, description = ?, status = ? WHERE id = ? AND user_id = ?',
      [title, description, status, req.params.id, req.user.id]
    );
    res.status(200).json({ success: true, message: 'Item updated' });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/items/:id — Delete item
const deleteItem = async (req, res, next) => {
  try {
    const [existing] = await db.query(
      'SELECT * FROM items WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }
    await db.query('DELETE FROM items WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    res.status(200).json({ success: true, message: 'Item deleted' });
  } catch (error) {
    next(error);
  }
};

// GET /api/stats — Dashboard statistics
const getStats = async (req, res, next) => {
  try {
    const [stats] = await db.query(
      `SELECT 
        COUNT(*) AS total,
        SUM(status = 'active') AS active,
        SUM(status = 'pending') AS pending,
        SUM(status = 'completed') AS completed
      FROM items WHERE user_id = ?`,
      [req.user.id]
    );
    res.status(200).json({ success: true, data: stats[0] });
  } catch (error) {
    next(error);
  }
};

module.exports = { getItems, getItem, createItem, updateItem, deleteItem, getStats };