const express = require("express");
const cors = require("cors");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "student-management-rest-api" });
});

app.use("/api/students", studentRoutes);

app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Endpoint not found." });
});

module.exports = app;
