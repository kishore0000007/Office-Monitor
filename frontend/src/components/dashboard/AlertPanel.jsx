import { motion, AnimatePresence } from "framer-motion";

export default function AlertPanel({ alerts = [] }) {
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-xl p-6 mt-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-2xl font-bold text-gray-800">
          🔔 Alert Notifications
        </h2>

        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {alerts.length} Alerts
        </span>
      </div>

      {alerts.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-5xl">✅</p>
          <p className="text-gray-500 mt-3">
            No alerts at the moment.
          </p>
        </div>
      ) : (
        <div className="space-y-3 max-h-80 overflow-y-auto">
          <AnimatePresence>
            {alerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 60 }}
                transition={{ duration: 0.3 }}
                className={`rounded-xl p-4 border flex justify-between items-center
                  ${
                    alert.type === "power"
                      ? "bg-red-100 border-red-400"
                      : "bg-blue-100 border-blue-400"
                  }`}
              >
                <div>
                  <h3 className="font-bold text-gray-800">
                    {alert.message}
                  </h3>

                  <p className="text-sm text-gray-600">
                    {alert.time}
                  </p>
                </div>

                <div className="text-2xl">
                  {alert.type === "power" ? "⚡" : "💡"}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}