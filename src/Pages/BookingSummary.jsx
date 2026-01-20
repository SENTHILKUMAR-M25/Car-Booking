import { motion } from "framer-motion";
import {
  MapPin,
  Car,
  User,
  Clock,
  IndianRupee,
  Tag,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function BookingSummary() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black px-4 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white">
            Booking Summary
          </h1>
          <p className="text-gray-400 mt-3">
            Review your trip before payment
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT : Trip & Car Details */}
          <div className="lg:col-span-2 space-y-6">

            {/* Trip Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-4">
                Trip Details
              </h2>

              <div className="space-y-3 text-gray-300 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>Chennai → Ooty</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>20 Feb 2026 • 6:00 AM</span>
                </div>
                <div className="flex items-center gap-2">
                  <Car size={16} />
                  <span>Round Trip</span>
                </div>
              </div>
            </motion.div>

            {/* Car & Driver */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-4">
                Car & Driver
              </h2>

              <div className="space-y-3 text-gray-300 text-sm">
                <div className="flex items-center gap-2">
                  <Car size={16} />
                  <span>SUV • Toyota Innova</span>
                </div>
                <div className="flex items-center gap-2">
                  <User size={16} />
                  <span>Driver Experience: 8 Years</span>
                </div>
              </div>
            </motion.div>

            {/* Tour Packages */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-4">
                Added Sightseeing
              </h2>

              <ul className="space-y-2 text-gray-300 text-sm">
                <li className="flex justify-between">
                  <span>Hill View Point</span>
                  <span>₹500</span>
                </li>
                <li className="flex justify-between">
                  <span>Waterfall Park</span>
                  <span>₹800</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* RIGHT : Price Summary */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 h-fit"
          >
            <h2 className="text-xl font-semibold text-white mb-6">
              Fare Summary
            </h2>

            <div className="space-y-3 text-gray-300 text-sm">
              <div className="flex justify-between">
                <span>Base Fare</span>
                <span>₹7,500</span>
              </div>
              <div className="flex justify-between">
                <span>Sightseeing</span>
                <span>₹1,300</span>
              </div>
              <div className="flex justify-between">
                <span>Driver Allowance</span>
                <span>₹700</span>
              </div>
              <div className="border-t border-white/10 pt-3 flex justify-between font-semibold text-white">
                <span>Total</span>
                <span>₹9,500</span>
              </div>
            </div>

            {/* Promo Code */}
            <div className="mt-6">
              <label className="text-sm text-gray-400">Promo Code</label>
              <div className="flex mt-2">
                <div className="relative flex-1">
                  <Tag
                    size={16}
                    className="absolute left-3 top-3 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="ENTER CODE"
                    className="w-full rounded-l-xl bg-black/40 border border-white/10 pl-10 py-2 text-white outline-none"
                  />
                </div>
                <button className="px-4 rounded-r-xl bg-blue-600 hover:bg-blue-700 text-white text-sm">
                  Apply
                </button>
              </div>
            </div>

            {/* Payment */}
            <Link to="/payment">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="mt-8 w-full py-4 rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold shadow-lg"
              >
                Proceed to Payment
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
