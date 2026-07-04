 import { useState, useEffect, useRef } from "react";
import api from "../services/api";
import socket from "../services/socket";
import toast from "react-hot-toast";

export default function useDevices() {
  const [devices, setDevices] = useState([]);
  const [power, setPower] = useState(null);
  const [history, setHistory] = useState([]);
  const [alerts, setAlerts] = useState([]);

  // Store previous devices for comparison
  const previousDevices = useRef([]);

  async function loadData() {
    try {
      const deviceRes = await api.get("/devices");
      const powerRes = await api.get("/power");

      setDevices(deviceRes.data);
      previousDevices.current = deviceRes.data;

      setPower(powerRes.data);

      setHistory([
        {
          time: new Date().toLocaleTimeString(),
          power: powerRes.data.totalPower,
        },
      ]);
    } catch (err) {
      console.error("Failed to load data:", err);
    }
  }

  useEffect(() => {
    loadData();

    // Device Updates
    socket.on("deviceUpdate", (updatedDevices) => {
      updatedDevices.forEach((device) => {
        const oldDevice = previousDevices.current.find(
          (d) => d.id === device.id
        );

        if (oldDevice && oldDevice.status !== device.status) {
          const message = `${device.room} | ${device.name} ${
            device.status ? "ON" : "OFF"
          }`;

          // Toast
          toast.success(message);

          // Alert Panel
          setAlerts((prev) => [
            {
              id: Date.now() + device.id,
              type: "device",
              message,
              time: new Date().toLocaleTimeString(),
            },
            ...prev.slice(0, 9),
          ]);
        }
      });

      previousDevices.current = updatedDevices;
      setDevices(updatedDevices);
    });

    // Power Updates
    socket.on("powerUpdate", (updatedPower) => {
      setPower(updatedPower);

      // Chart history
      setHistory((prev) => [
        ...prev.slice(-19),
        {
          time: new Date().toLocaleTimeString(),
          power: updatedPower.totalPower,
        },
      ]);

      // High Power Alert
      if (updatedPower.totalPower >= 200) {
        toast.error(
          `⚠ High Power Usage: ${updatedPower.totalPower} W`
        );

        setAlerts((prev) => [
          {
            id: Date.now(),
            type: "power",
            message: `High Power Usage (${updatedPower.totalPower} W)`,
            time: new Date().toLocaleTimeString(),
          },
          ...prev.slice(0, 9),
        ]);
      }
    });

    return () => {
      socket.off("deviceUpdate");
      socket.off("powerUpdate");
    };
  }, []);

  return {
    devices,
    power,
    history,
    alerts,
  };
}