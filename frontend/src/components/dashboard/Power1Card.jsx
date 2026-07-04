 import { motion } from "framer-motion";

export default function Power1Card({ power }) {
  if (!power) return null;

  const totalPower = power.totalPower;

  const status =
    totalPower > 200
      ? "High Usage"
      : totalPower > 100
      ? "Moderate"
      : "Normal";

  const statusColor =
    totalPower > 200
      ? "text-red-200"
      : totalPower > 100
      ? "text-yellow-200"
      : "text-green-200";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.02,
      }}
      transition={{
        duration: 0.4,
      }}
      className="rounded-2xl overflow-hidden shadow-xl bg-linear-to-r from-blue-700 via-blue-600 to-cyan-500 text-white p-8"
    >
      <div className="flex flex-col lg:flex-row justify-between items-center gap-8">

        {/* Left */}
        <div>
          <p className="uppercase tracking-widest text-blue-100">
            Current Consumption
          </p>

          <motion.h1
            key={totalPower}
            initial={{
              scale: 0.8,
            }}
            animate={{
              scale: 1,
            }}
            transition={{
              type: "spring",
              stiffness: 250,
            }}
            className="text-6xl font-extrabold mt-2"
          >
            {totalPower}
            <span className="text-3xl ml-2">W</span>
          </motion.h1>

          <p className={`mt-3 font-semibold ${statusColor}`}>
            {status}
          </p>
        </div>

        {/* Right */}
        <div className="grid grid-cols-2 gap-5">

          <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm text-center">
            <h3 className="text-sm uppercase text-blue-100">
              Rooms
            </h3>

            <p className="text-3xl font-bold mt-2">
              {Object.keys(power.rooms || {}).length}
            </p>
          </div>

          <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm text-center">
            <h3 className="text-sm uppercase text-blue-100">
              Status
            </h3>

            <p className="text-xl font-bold mt-2">
              ⚡ Live
            </p>
          </div>

        </div>
      </div>

      {/* Progress */}

      <div className="mt-8">

        <div className="flex justify-between text-sm mb-2">
          <span>Power Usage</span>
          <span>{totalPower} W</span>
        </div>

        <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">

          <motion.div
            initial={{
              width: 0,
            }}
            animate={{
              width: `${Math.min((totalPower / 300) * 100, 100)}%`,
            }}
            transition={{
              duration: 0.7,
            }}
            className={`h-full rounded-full ${
              totalPower > 200
                ? "bg-red-400"
                : totalPower > 100
                ? "bg-yellow-300"
                : "bg-green-300"
            }`}
          />

        </div>

      </div>
    </motion.div>
  );
}