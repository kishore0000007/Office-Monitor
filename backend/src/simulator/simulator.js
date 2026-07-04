 const devices = require("../data/devices");
const { getIO } = require("../socket/socket");
const calculatePower = require("../services/powerService");
const alertEngine = require("../services/alertEngine");

function startSimulator() {
  setInterval(async () => {
    const randomIndex = Math.floor(Math.random() * devices.length);

    devices[randomIndex].status = !devices[randomIndex].status;
    devices[randomIndex].lastChanged = new Date();

    const io = getIO();

    io.emit("deviceUpdate", devices);
    io.emit("powerUpdate", calculatePower(devices));

    await alertEngine(devices);

    console.log(
      `${devices[randomIndex].room} | ${devices[randomIndex].name} -> ${
        devices[randomIndex].status ? "ON" : "OFF"
      }`
    );
  }, 5000);
}

module.exports = startSimulator;