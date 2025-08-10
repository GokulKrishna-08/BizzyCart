// backend/routes/cart.js
const express = require('express');
const router = express.Router();
const pool = require('../db');

let cart = [];

// Add to cart (with quantity)
router.post('/cart', async (req, res) => {
  const { itemId, quantity = 1 } = req.body;
  try {
    const result = await pool.query('SELECT * FROM items WHERE id = $1', [itemId]);
    if (result.rows.length > 0) {
      const existing = cart.find(item => item.id === itemId);
      if (existing) {
        existing.quantity += quantity;
      } else {
        cart.push({ ...result.rows[0], quantity });
      }
      res.json({ cart });
    } else {
      res.status(404).json({ error: 'Item not found' });
    }
  } catch (err) {
    console.error('Add to cart error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Get cart
router.get('/cart', (req, res) => {
  res.json(cart);
});

// Remove item from cart
router.delete('/cart/:id', (req, res) => {
  const itemId = parseInt(req.params.id);
  cart = cart.filter(item => item.id !== itemId);
  res.json({ message: 'Item removed', cart });
});

module.exports = router;
