const express = require("express");
const router = express.Router();
const db = require("../db/queries");

// PUT update customer
router.put("/customers/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, phone } = req.body;
  try {
    const updatedCustomer = await db.updateCustomer(id, name, email, phone);
    if (updatedCustomer) {
      res.json(updatedCustomer);
    } else {
      res.status(404).json({ error: "Customer not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
