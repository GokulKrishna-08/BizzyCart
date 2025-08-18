// backend/routes/getRoutes.js
const express = require("express");
const router = express.Router();
const { getItems } = require("../db/queries");

// Fetch all items
router.get("/items", async (req, res) => {
  try {
    const items = await getItems();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

module.exports = router;
