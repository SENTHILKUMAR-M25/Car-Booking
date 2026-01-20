
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Calendar, ArrowRight, ShieldCheck, Sparkles, Navigation } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

export default function Home() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [showLocationPopup, setShowLocationPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowLocationPopup(true), 1200);
    return () => clearTimeout(timer);
  }, []);
  const navigate = useNavigate();

  const getCurrentLocation = () => {
    setShowLocationPopup(false);
    if (!navigator.geolocation) return;
    setLoadingLocation(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await res.json();
          setSource(data.address.city || data.address.town || data.display_name.split(',')[0]);
        } catch {
          alert("Unable to fetch address");
        } finally {
          setLoadingLocation(false);
        }
      },
      () => setLoadingLocation(false),
      { enableHighAccuracy: true }
    );
  };
  const handleSearch = () => {
    if (!source || !destination || !date) {
      alert("Please fill source, destination and date");
      return;
    }

    navigate("/bookings", {
      state: {
        source,
        destination,
        date,
      },
    });
  };

  return (
    <div className="bg-[#020617] text-white min-h-screen selection:bg-blue-500/30 overflow-hidden">

      {/* 🌌 Animated Background Ambient Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-purple-600/10 blur-[120px] rounded-full animate-bounce" style={{ animationDuration: '10s' }} />
      </div>

      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-32 pb-20 px-6 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium mb-6"
        >
          <Sparkles size={14} /> New: AI Sightseeing Suggestions
        </motion.div>

        <div className="max-w-5xl text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]"
          >
            Your Journey, <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-500 bg-clip-text text-transparent">
              Reimagined by AI.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            The world’s first travel assistant that syncs premium fleets with
            real-time sightseeing intelligence.
          </motion.p>
        </div>
      </section>

      {/* ================= SEARCH CARD ================= */}
      <section className="px-6 relative z-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="p-1 rounded-3xl bg-gradient-to-b from-white/10 to-transparent backdrop-blur-2xl">
            <div className="bg-[#0f172a]/90 rounded-[22px] p-4 md:p-8 shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

                <div className="md:col-span-4">
                  <Label>From where?</Label>
                  <Input icon={Navigation} placeholder="Current City" value={source} onChange={(e) => setSource(e.target.value)} loading={loadingLocation} />
                </div>

                <div className="md:col-span-4">
                  <Label>To where?</Label>
                  <Input icon={MapPin} placeholder="Destination" value={destination} onChange={(e) => setDestination(e.target.value)} />
                </div>

                <div className="md:col-span-2">
                  <Label>When?</Label>
                  <Input icon={Calendar} type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>

                <div className="md:col-span-2 flex items-end">
                  <button
                    onClick={handleSearch}
                    className="bg-blue-600 hover:bg-blue-700 p-3 rounded-xl flex items-center justify-center font-medium"
                  >
                    Search
                  </button>
                </div>

              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================= LOCATION MODAL ================= */}
      <AnimatePresence>
        {showLocationPopup && (
          <motion.div className="fixed inset-0 flex items-center justify-center z-[100] p-4">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowLocationPopup(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="bg-slate-900 border border-white/10 rounded-3xl p-8 max-w-sm w-full relative shadow-3xl text-center"
            >
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="text-blue-400" size={32} />
              </div>
              <h2 className="text-2xl font-bold mb-2">Personalize Trip</h2>
              <p className="text-gray-400 text-sm mb-8">
                Allow location to see the best nearby sightseeing stops for your upcoming route.
              </p>
              <div className="space-y-3">
                <button onClick={getCurrentLocation} className="w-full py-4 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-colors">
                  Enable High Accuracy
                </button>
                <button onClick={() => setShowLocationPopup(false)} className="w-full py-2 text-gray-500 hover:text-white text-sm font-medium">
                  Maybe later
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Sub-Components ---------- */

function Label({ children }) {
  return <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2 ml-1">{children}</label>;
}

function Input({ icon: Icon, loading, ...props }) {
  return (
    <div className="group relative flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus-within:border-blue-500/50 focus-within:bg-white/10 transition-all">
      <Icon size={18} className={`${loading ? 'animate-spin text-blue-400' : 'text-gray-400 group-focus-within:text-blue-400'} transition-colors`} />
      <input
        {...props}
        className="bg-transparent outline-none w-full text-sm placeholder:text-gray-600"
      />
    </div>
  );
}