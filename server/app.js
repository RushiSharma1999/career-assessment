require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

// EXAMPLE ROUTE (keep your existing routes here)
app.get("/health", (req, res) => res.json({ ok: true }));

module.exports = app;
