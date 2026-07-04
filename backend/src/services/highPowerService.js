 const calculatePower = require("./powerService");
const sendAlert = require("./discordService");
const duplicate = require("./duplicateAlertService");

async function highPowerService(devices) {
  const power = calculatePower(devices);

  if (power.totalPower > 500) {
    const key = "HIGH_POWER";

    if (!duplicate.alreadySent(key)) {
      await sendAlert(
        `⚡ High Power Alert\n\nCurrent Usage: ${power.totalPower}W`
      );

      duplicate.remember(key);
    }
  }
}

module.exports = highPowerService;