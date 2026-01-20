import { motion } from "framer-motion";
import {
  Car,
  MapPin,
  Calendar,
  IndianRupee,
  Eye,
} from "lucide-react";
import { Link } from "react-router-dom";

const bookings = [
  {
    id: "BK10231",
    from: "Chennai",
    to: "Ooty",
    date: "20 Feb 2026",
    car: "Toyota Innova",
    amount: 9500,
    status: "Completed",
  },
  {
    id: "BK10244",
    from: "Bangalore",
    to: "Mysore",
    date: "05 Mar 2026",
    car: "Swift Dzire",
    amount: 4200,
    status: "Upcoming",
  },
  {
    id: "BK10277",
    from: "Coimbatore",
    to: "Valparai",
    date: "12 Jan 2026",
    car: "SUV",
    amount: 6800,
    status: "Cancelled",
  },
];

export default function BookingHistory() {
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
            Booking History
          </h1>
          <p className="text-gray-400 mt-3">
            View and manage your past & upcoming trips
          </p>
        </motion.div>

        {/* Booking List */}
        <div className="space-y-6">
          {bookings.map((booking, index) => (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-xl"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

                {/* Left */}
                <div className="space-y-2 text-gray-300 text-sm">
                  <p className="text-white font-semibold text-lg">
                    {booking.from} → {booking.to}
                  </p>

                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{booking.date}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Car size={16} />
                    <span>{booking.car}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <IndianRupee size={16} />
                    <span>₹{booking.amount}</span>
                  </div>
                </div>

                {/* Right */}
                <div className="flex flex-col items-end gap-4">
                  <span
                    className={`px-4 py-1 rounded-full text-sm font-medium
                      ${
                        booking.status === "Completed"
                          ? "bg-green-600/20 text-green-400"
                          : booking.status === "Upcoming"
                          ? "bg-blue-600/20 text-blue-400"
                          : "bg-red-600/20 text-red-400"
                      }`}
                  >
                    {booking.status}
                  </span>

                  <Link to={`/booking/${booking.id}`}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold"
                    >
                      <Eye size={16} />
                      View Details
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State (future) */}
        {bookings.length === 0 && (
          <div className="text-center text-gray-400 mt-20">
            No bookings found.
          </div>
        )}
      </div>
    </section>
  );
}
