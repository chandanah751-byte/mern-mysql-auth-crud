require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const itemsRoutes = require("./routes/itemRoutes"); 
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test DB Connection
app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1");
    res.send("Database connected ✅");
  } catch (err) {
    res.status(500).send("DB connection failed ❌");
  }
});

// Routes
app.use("/api/auth", authRoutes);   // Auth endpoints
app.use("/api/items", itemsRoutes); // Items CRUD & stats

// Global Error Handler
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});