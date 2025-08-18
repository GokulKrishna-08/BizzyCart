const express = require("express");
const router = express.Router();
const db = require("../db/queries");

// POST new customer
router.post("/customers", async (req, res) => {
  const { name, email, phone, password } = req.body;
  try {
    const newCustomer = await db.addCustomer(name, email, phone, password);
    res.status(201).json(newCustomer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
