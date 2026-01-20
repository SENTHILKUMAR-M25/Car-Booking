import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-black px-4">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 shadow-2xl max-w-md w-full"
      >
        <h1 className="text-7xl font-extrabold text-white">404</h1>
        <p className="text-xl text-gray-300 mt-4">
          Page Not Found
        </p>
        <p className="text-gray-400 mt-2">
          The page you’re looking for doesn’t exist or was moved.
        </p>

        <div className="flex justify-center gap-4 mt-8">
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg"
            >
              <Home size={18} />
              Go Home
            </motion.button>
          </Link>

          <motion.button
            onClick={() => window.history.back()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-gray-300 hover:text-white"
          >
            <ArrowLeft size={18} />
            Go Back
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
