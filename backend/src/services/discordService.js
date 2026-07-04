const axios = require("axios");

async function sendAlert(message) {
  try {
    await axios.post("http://localhost:4000/alert", {
      message,
    });
  } catch (err) {
    console.log(err.message);
  }
}

module.exports = sendAlert;