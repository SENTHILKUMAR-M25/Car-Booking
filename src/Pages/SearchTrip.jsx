import { motion } from "framer-motion";
import { MapPin, Calendar, Clock, ArrowRightLeft } from "lucide-react";

export default function SearchTrip() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black px-4 py-16">
      <div className="max-w-4xl mx-auto">

        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white">
            Plan Your Trip
          </h1>
          <p className="text-gray-400 mt-3">
            Choose your route and travel details
          </p>
        </motion.div>

        {/* Search Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl"
        >
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Source */}
            <div>
              <label className="text-sm text-gray-300">From</label>
              <div className="relative mt-2">
                <MapPin className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Enter pickup location"
                  className="w-full rounded-xl bg-black/40 border border-white/10 pl-10 pr-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            {/* Destination */}
            <div>
              <label className="text-sm text-gray-300">To</label>
              <div className="relative mt-2">
                <MapPin className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Enter destination"
                  className="w-full rounded-xl bg-black/40 border border-white/10 pl-10 pr-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            {/* Date */}
            <div>
              <label className="text-sm text-gray-300">Travel Date</label>
              <div className="relative mt-2">
                <Calendar className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="date"
                  className="w-full rounded-xl bg-black/40 border border-white/10 pl-10 pr-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            {/* Time */}
            <div>
              <label className="text-sm text-gray-300">Pickup Time</label>
              <div className="relative mt-2">
                <Clock className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="time"
                  className="w-full rounded-xl bg-black/40 border border-white/10 pl-10 pr-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            {/* Trip Type */}
            <div className="md:col-span-2">
              <label className="text-sm text-gray-300">Trip Type</label>
              <select
                className="w-full mt-2 rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="oneway">One Way</option>
                <option value="roundtrip">Round Trip</option>
                <option value="local">Local / Hourly</option>
              </select>
            </div>

            {/* Search Button */}
            <div className="md:col-span-2 mt-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg"
              >
                <ArrowRightLeft size={20} />
                Search Available Cars
              </motion.button>
            </div>

          </form>
        </motion.div>
      </div>
    </section>
  );
}
