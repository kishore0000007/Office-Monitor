<div align="center">

# ⚡ Office Monitor

### Real-Time Office Energy Monitoring System

*Simulate devices. Monitor power. Visualize live. Alert remotely.*

![Node](https://img.shields.io/badge/Node.js-v18+-339933?style=flat-square&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-Vite-61DAFB?style=flat-square&logo=react&logoColor=black)
![Socket.IO](https://img.shields.io/badge/Socket.IO-realtime-010101?style=flat-square&logo=socket.io&logoColor=white)
![Discord.js](https://img.shields.io/badge/Discord.js-bot-5865F2?style=flat-square&logo=discord&logoColor=white)
![License](https://img.shields.io/badge/status-university%20project-orange?style=flat-square)

</div>

---

## ✨ Overview

**Office Monitor** is a full-stack IoT simulation platform that models an office full of connected devices — lights, fans, and more — broadcasting real-time power data across a dashboard and into Discord.

It's built as three cooperating services:

| Component | Role |
|---|---|
| 🖥️ **Backend Server** | Simulates devices, computes power draw, streams updates via Socket.IO |
| 📊 **Frontend Dashboard** | Modern, responsive UI for live monitoring |
| 🤖 **Discord Bot** | Remote status checks and alerts, right from Discord |

---

## 🚀 Features

<table>
<tr>
<td valign="top" width="33%">

**Dashboard**
- Real-time device monitoring
- Live power consumption graphs
- Room-wise device cards
- Search & filter devices
- Dark / Light mode
- Glassmorphism UI
- Connection status indicator
- CSV export

</td>
<td valign="top" width="33%">

**Backend**
- IoT device simulator
- Power consumption engine
- REST API
- Socket.IO broadcasting
- Live frontend sync

</td>
<td valign="top" width="33%">

**Discord Bot**
- Office status command
- Room-level lookups
- Power usage reports
- Manual alerts
- Rich embed messages

</td>
</tr>
</table>

---

## 🏗️ Architecture

<div align="center">
<img src="./assets/system-architecture.jpeg" alt="System Architecture Diagram" width="480"/>
</div>

The **ESP32** acts as the smart office controller, generating simulated device data (lights, fans, temperature, humidity). This flows into the **Backend Server**, which exposes it via REST API / MQTT and persists it to a database. From there, it fans out to the **Web Dashboard** for live status and control, and the **Discord Bot** for notifications, commands, and alerts.

---

## 🔧 Hardware Simulation (ESP32 Circuit)

<div align="center">
<img src="./assets/circuit-diagram.jpeg" alt="ESP32 Circuit Diagram" width="480"/>
</div>

Five physical switches (`L1`, `L2`, `L3`, `F1`, `F2`) are wired as digital inputs to the ESP32, each mapped one-to-one to a resistor-driven output (`Light 1`, `Light 2`, `Light 3`, `Fan 1`, `Fan 2`). Flipping a switch drives its corresponding output LOW/HIGH, lighting the matching LED.

**🔗 Live simulation:** [wokwi.com/projects/468598634037476353](https://wokwi.com/projects/468598634037476353)

<div align="center">
<img src="./assets/wokwi-simulation.jpeg" alt="Wokwi ESP32 Simulation" width="600"/>
</div>

The Wokwi sketch pairs each switch pin with an output pin and polls them in a loop:

```cpp
const int outputs[5] = {2, 4, 5, 18, 19};
const int switches[5] = {13, 14, 25, 26, 27};

void setup() {
  for (int i = 0; i < 5; i++) {
    pinMode(outputs[i], OUTPUT);
    pinMode(switches[i], INPUT_PULLUP);
  }
}

void loop() {
  for (int i = 0; i < 5; i++) {
    digitalWrite(outputs[i], digitalRead(switches[i]) == LOW);
  }
}
```

---

## 📁 Project Structure

```
office-monitor/
├── backend/
│   ├── src/
│   ├── data/
│   ├── routes/
│   ├── services/
│   ├── simulator/
│   ├── socket/
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── package.json
│
└── discord-bot/
    ├── commands/
    ├── services/
    ├── index.js
    └── package.json
```

---

## 🧰 Tech Stack

| Layer | Stack |
|---|---|
| **Frontend** | React · Vite · Tailwind CSS · Socket.IO Client · Recharts |
| **Backend** | Node.js · Express.js · Socket.IO · Axios |
| **Discord Bot** | Discord.js · Express · Axios |

---

## ✅ Prerequisites

- Node.js **v18+**
- npm
- A Discord Developer account + Bot Token

---

## 📦 Installation

```bash
git clone <repository-url>
cd office-monitor
```

### 1️⃣ Backend

```bash
cd backend
npm install
npm install axios
```

Create `.env`:

```env
PORT=5001
```

Run it:

```bash
npm run dev
```

➡️ Backend live at `http://localhost:5001`

---

### 2️⃣ Frontend

```bash
cd frontend
npm install
npm run dev
```

➡️ Frontend live at `http://localhost:5173`

---

### 3️⃣ Discord Bot

```bash
cd discord-bot
npm install
npm install express
```

Create `.env`:

```env
TOKEN=YOUR_DISCORD_BOT_TOKEN
ALERT_CHANNEL_ID=YOUR_CHANNEL_ID
BACKEND_URL=http://localhost:5001/api
```

Run it:

```bash
node index.js
```

Expected output:

```
=================================
🤖 Logged in as IOT
✅ Bot is online!
=================================
📢 Alert Channel: #alert
```

---

## ▶️ Running Everything

Open three terminals side by side:

| Terminal | Command |
|---|---|
| 1 — Backend | `cd backend && npm run dev` |
| 2 — Frontend | `cd frontend && npm run dev` |
| 3 — Discord Bot | `cd discord-bot && node index.js` |

---

## 🔌 REST API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/devices` | Returns all simulated devices |
| `GET` | `/api/power` | Returns total power consumption |
| `GET` | `/api/status` | Returns online/offline devices, totals, and current usage |
| `GET` | `/api/room/:roomName` | Returns room name, active lights/fans, power usage, device list |

Example:

```
GET /api/room/Work%20Room%201
```

---

## 🎮 Discord Commands

| Command | Description |
|---|---|
| `!status` | Current office status |
| `!usage` | Total power consumption |
| `!room <Room Name>` | Info about a specific room (e.g. `!room Work Room 1`) |
| `!alert` | Sends a test alert to the configured channel |
| `!help` | Lists all commands |

---

## 📡 Socket.IO Events

| Event | Payload |
|---|---|
| `deviceUpdate` | Fired whenever a device changes state |
| `powerUpdate` | Fired whenever total power consumption changes |

---

## 🗺️ Roadmap

- [ ] Automatic Discord alert notifications
- [ ] High power usage detection
- [ ] Office-closed detection
- [ ] Long-running device detection
- [ ] AI-generated conversational responses
- [ ] Historical power analytics
- [ ] Database integration
- [ ] User authentication

---

## 👤 Author

**Kishore Roy**
**Mysha Rahman**
**Moinul Islam**
**Rayena Rahman**
Department of Computer Science and Engineering
