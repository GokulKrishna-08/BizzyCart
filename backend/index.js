// backend/index.js
const express = require("express");
const cors = require("cors"); // ✅ Import CORS
const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // ✅ Enable CORS for all requests
app.use(express.json());

// Routes
const getRoutes = require("./routes/getRoutes");
const postRoutes = require("./routes/postRoutes");
const putRoutes = require("./routes/putRoutes");

app.use(getRoutes);
app.use(postRoutes);
app.use(putRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("✅ Backend is running! Welcome to the Online Business Portal API.");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
