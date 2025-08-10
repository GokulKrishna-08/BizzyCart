// backend/routes/customer.js
const express = require('express');
const bcrypt = require('bcrypt');
const router = express.Router();
const pool = require('../db');

// Signup
router.post('/signup', async (req, res) => {
  const { name, email, phone, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    await pool.query(
      `INSERT INTO customers (name, email, phone, password) VALUES ($1, $2, $3, $4)`,
      [name, email, phone, hashedPassword]
    );
    res.json({ message: 'Signup successful' });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { phone, password } = req.body;
  try {
    const result = await pool.query(`SELECT * FROM customers WHERE phone = $1`, [phone]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found' });

    const user = result.rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid password' });

    res.json({ message: 'Login successful', user });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Update customer
router.put('/customer/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email, phone, age, gender } = req.body;
  try {
    await pool.query(
      `UPDATE customers SET name = $1, email = $2, phone = $3, age = $4, gender = $5 WHERE id = $6`,
      [name, email, phone, age, gender, id]
    );
    res.json({ message: 'Customer updated successfully' });
  } catch (err) {
    console.error('Update error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
