 require("dotenv").config();

const http = require("http");

const app = require("./app");
const startSimulator = require("./simulator/simulator");

const { initSocket } = require("./socket/socket");

const server = http.createServer(app);

initSocket(server);
const apiRoutes = require("./routes/api");

app.use("/api", apiRoutes);

const PORT = process.env.PORT || 5001;

startSimulator();

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});