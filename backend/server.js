const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("../config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("../routes/authRoutes"));
app.use("/api/todos", require("../routes/todoRoutes"));

app.get("/", (req, res) => {
  res.send("API is running...");
});

// ✅ EXPORT instead of listen
module.exports = app;