// backend/routes/items.js
const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get items with search, filter, and pagination
router.get('/items', async (req, res) => {
  const { search, category, minPrice, maxPrice, page = 1, limit = 10 } = req.query;
  let query = 'SELECT * FROM items WHERE 1=1';
  let params = [];
  let count = 1;

  if (search) {
    query += ` AND name ILIKE $${count++}`;
    params.push(`%${search}%`);
  }
  if (category) {
    query += ` AND category = $${count++}`;
    params.push(category);
  }
  if (minPrice) {
    query += ` AND price >= $${count++}`;
    params.push(minPrice);
  }
  if (maxPrice) {
    query += ` AND price <= $${count++}`;
    params.push(maxPrice);
  }

  query += ` ORDER BY id LIMIT $${count++} OFFSET $${count}`;
  params.push(limit);
  params.push((page - 1) * limit);

  try {
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching items:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Get top 5 lowest-priced items
router.get('/hot-deals', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM items ORDER BY price ASC LIMIT 5');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching hot deals:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
