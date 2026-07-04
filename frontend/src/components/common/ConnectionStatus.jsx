 import { useEffect, useState } from "react";
import socket from "../../services/socket";

export default function ConnectionStatus() {
  const [connected, setConnected] = useState(socket.connected);

  useEffect(() => {
    const onConnect = () => {
      console.log("Connected");
      setConnected(true);
    };

    const onDisconnect = () => {
      console.log("Disconnected");
      setConnected(false);
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    // Sync with the current socket state
    setConnected(socket.connected);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, []);

  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-white ${
        connected ? "bg-green-500" : "bg-red-500"
      }`}
    >
      <span
        className={`w-3 h-3 rounded-full ${
          connected ? "bg-white animate-pulse" : "bg-white"
        }`}
      ></span>

      {connected ? "🟢 Connected" : "🔴 Disconnected"}
    </div>
  );
}