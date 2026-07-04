 import { motion } from "framer-motion";

export default function Device1Card({ device }) {
  const icon = device.type === "light" ? "💡" : "🌀";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{
        opacity: 1,
        scale: 1,
        backgroundColor: device.status
          ? "rgb(220 252 231)"
          : "rgb(254 226 226)",
      }}
      transition={{ duration: 0.3 }}
      whileHover={{
        scale: 1.03,
      }}
      className={`rounded-xl border p-4 shadow-md transition-all
        ${
          device.status
            ? "border-green-400"
            : "border-red-400"
        }`}
    >
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2">
            <span className="text-2xl">{icon}</span>
            {device.name}
          </h3>

          <p className="text-gray-600 capitalize">
            {device.type}
          </p>
        </div>

        <motion.div
          key={device.status}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 300,
          }}
          className={`px-3 py-1 rounded-full text-sm font-bold
            ${
              device.status
                ? "bg-green-600 text-white"
                : "bg-red-600 text-white"
            }`}
        >
          {device.status ? "ON" : "OFF"}
        </motion.div>
      </div>

      <div className="mt-4 flex justify-between items-center">
        <span className="text-gray-700 font-semibold">
          ⚡ {device.power} W
        </span>

        <small className="text-gray-500">
          {new Date(device.lastChanged).toLocaleTimeString()}
        </small>
      </div>

      {/* Animated Status Bar */}
      <div className="mt-4 h-2 rounded-full bg-gray-200 overflow-hidden">
        <motion.div
          animate={{
            width: device.status ? "100%" : "0%",
          }}
          transition={{ duration: 0.5 }}
          className={`h-full ${
            device.status
              ? "bg-green-500"
              : "bg-red-500"
          }`}
        />
      </div>
    </motion.div>
  );
}