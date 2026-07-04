const sendAlert = require("./discordService");
const duplicate = require("./duplicateAlertService");

async function officeClosedService(devices) {
  const hour = new Date().getHours();

  if (hour < 22) return;

  const onDevices = devices.filter((d) => d.status);

  if (!onDevices.length) return;

  const key = "OFFICE_CLOSED";

  if (duplicate.alreadySent(key)) return;

  await sendAlert(
`⚠️ Office Closed

${onDevices.length} devices are still ON.

Please check immediately.`
  );

  duplicate.remember(key);
}

module.exports = officeClosedService;