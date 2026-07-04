 const express = require("express");
const devices = require("../data/devices");
const calculatePower = require("../services/powerService");

const router = express.Router();

router.get("/devices", (req, res) => {
  res.json(devices);
});

router.get("/power", (req, res) => {
  res.json(calculatePower());
});

module.exports = router;