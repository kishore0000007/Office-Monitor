const highPowerService = require("./highPowerService");
const officeClosedService = require("./officeClosedService");
const longRunningService = require("./longRunningService");

async function alertEngine(devices) {
  await highPowerService(devices);
  await officeClosedService(devices);
  await longRunningService(devices);
}

module.exports = alertEngine;