 require("dotenv").config();

const express = require("express");
const { Client, GatewayIntentBits } = require("discord.js");

const status = require("./commands/status");
const room = require("./commands/room");
const usage = require("./commands/usage");

const app = express();
app.use(express.json());

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

let alertChannel = null;

client.once("clientReady", async () => {
  console.log("=================================");
  console.log(`🤖 Logged in as ${client.user.tag}`);
  console.log("✅ Bot is online!");
  console.log("=================================");

  try {
    alertChannel = await client.channels.fetch(
      process.env.ALERT_CHANNEL_ID
    );

    console.log(`📢 Alert Channel: #${alertChannel.name}`);
  } catch (err) {
    console.error(err);
  }
});

async function sendAlert(message) {
  if (!alertChannel) return;

  try {
    await alertChannel.send(message);
    console.log("📨 Alert Sent");
  } catch (err) {
    console.error(err);
  }
}

app.post("/alert", async (req, res) => {
  try {
    await sendAlert(req.body.message);

    res.json({
      success: true,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
    });
  }
});

app.listen(4000, () => {
  console.log("🚀 Discord Alert API running on port 4000");
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  const msg = message.content.trim().toLowerCase();

  try {
    if (msg === "!status") {
      return message.reply(await status());
    }

    if (msg.startsWith("!room")) {
      const roomName = msg.replace("!room", "").trim();

      if (!roomName) {
        return message.reply(
          "Usage:\n`!room Drawing Room`\n`!room Work Room 1`"
        );
      }

      return message.reply(await room(roomName));
    }

    if (msg === "!usage") {
      return message.reply(await usage());
    }

    if (msg === "!alert") {
      await sendAlert(
        "🚨 **Office Alert**\n\n⚠️ Work Room lights ON.\nPlease check immediately."
      );

      return message.reply("✅ Alert sent.");
    }

    if (msg === "!help") {
      return message.reply(`
📋 Commands

!status
!usage
!room Drawing Room
!room Work Room 1
!room Work Room 2
!alert
!help
`);
    }
  } catch (err) {
    console.error(err);
    message.reply("⚠️ Something went wrong.");
  }
});

client.on("error", console.error);
client.on("warn", console.warn);

client.login(process.env.TOKEN);

module.exports = {
  sendAlert,
};