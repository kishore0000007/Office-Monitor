const sendAlert = require("./discordService");

async function longRunningService(devices) {
  const now = Date.now();

  for (const device of devices) {
    if (!device.status) continue;

    const minutes =
      (now - new Date(device.lastChanged).getTime()) / 60000;

    if (minutes >= 120) {
      await sendAlert(
        `⏱️ ${device.name} has been running for over 2 hours.`
      );
    }
  }
}

module.exports = longRunningService;