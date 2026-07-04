const express = require("express");
const cors = require("cors");

const deviceRoutes = require("./routes/devices");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", deviceRoutes);

module.exports = app;