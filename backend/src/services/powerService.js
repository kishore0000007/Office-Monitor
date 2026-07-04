const devices = require("../data/devices");

function calculatePower() {
  let totalPower = 0;

  const rooms = {
    "Drawing Room": 0,
    "Work Room 1": 0,
    "Work Room 2": 0,
  };

  devices.forEach((device) => {
    if (device.status) {
      totalPower += device.power;
      rooms[device.room] += device.power;
    }
  });

  return {
    totalPower,
    rooms,
  };
}

module.exports = calculatePower;