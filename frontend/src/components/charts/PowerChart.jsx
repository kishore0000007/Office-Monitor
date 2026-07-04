 import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function PowerChart({ history }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-xl p-6 mt-6"
    >
      <div className="flex justify-between items-center mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            📈 Live Power Usage
          </h2>

          <p className="text-gray-500">
            Last 20 power readings
          </p>
        </div>

        <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
          ● LIVE
        </div>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={history}>
          <CartesianGrid strokeDasharray="4 4" />

          <XAxis
            dataKey="time"
            tick={{ fontSize: 12 }}
          />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="power"
            stroke="#2563eb"
            strokeWidth={3}
            dot={false}
            activeDot={{
              r: 6,
            }}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}