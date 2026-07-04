const express = require("express");

const router = express.Router();

const devices = require("../data/devices");
const calculatePower = require("../services/powerService");

router.get("/devices", (req, res) => {
  res.json(devices);
});

router.get("/power", (req, res) => {
  res.json(calculatePower(devices));
});

router.get("/status", (req, res) => {
  const online = devices.filter(d => d.status).length;
  const offline = devices.length - online;

  const power = calculatePower(devices);

  res.json({
    online,
    offline,
    totalDevices: devices.length,
    totalPower: power.totalPower
  });
});

router.get("/room/:room", (req, res) => {

  const room = decodeURIComponent(req.params.room);

  const roomDevices = devices.filter(
    d => d.room.toLowerCase() === room.toLowerCase()
  );

  if (!roomDevices.length) {
    return res.status(404).json({
      message: "Room not found"
    });
  }

  const lights = roomDevices.filter(
    d => d.type === "light" && d.status
  ).length;

  const fans = roomDevices.filter(
    d => d.type === "fan" && d.status
  ).length;

  const power = roomDevices.reduce(
    (sum, d) => d.status ? sum + d.power : sum,
    0
  );

  res.json({
    room,
    lights,
    fans,
    power,
    devices: roomDevices
  });

});

module.exports = router;