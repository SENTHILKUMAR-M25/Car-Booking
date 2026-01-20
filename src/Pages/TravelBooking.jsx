// import { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   User,
//   Phone,
//   MapPin,
//   Users,
//   MessageSquare,
//   ArrowRight,
// } from "lucide-react";
// import { Link , useLocation } from "react-router-dom";

// export default function TravelBooking() {
//   const [pickup, setPickup] = useState("");
//   const [loadingLocation, setLoadingLocation] = useState(false);

//   // 📍 Get Current Location
//   const getCurrentLocation = () => {
//     if (!navigator.geolocation) {
//       alert("Geolocation not supported by your browser");
//       return;
//     }

//     setLoadingLocation(true);

//     navigator.geolocation.getCurrentPosition(
//       async (position) => {
//         try {
//           const { latitude, longitude } = position.coords;

//           // Reverse Geocoding (OpenStreetMap - Free)
//           const res = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
//           );
//           const data = await res.json();

//           setPickup(data.display_name || "Current Location");
//         } catch (err) {
//           alert("Unable to fetch pickup address");
//         } finally {
//           setLoadingLocation(false);
//         }
//       },
//       (error) => {
//         alert(error.message);
//         setLoadingLocation(false);
//       },
//       { enableHighAccuracy: true, timeout: 10000 }
//     );
//   };

//   return (
//     <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black px-4 py-16">
//       <div className="max-w-4xl mx-auto">

//         {/* Title */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-12"
//         >
//           <h1 className="text-4xl font-bold text-white">
//             Travel Booking Details
//           </h1>
//           <p className="text-gray-400 mt-3">
//             Confirm traveller and pickup information
//           </p>
//         </motion.div>

//         {/* Booking Form */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.5 }}
//           className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl"
//         >
//           <form className="space-y-6">

//             {/* Traveller Name */}
//             <div>
//               <label className="text-sm text-gray-300">Traveller Name</label>
//               <div className="relative mt-2">
//                 <User className="absolute left-3 top-3 text-gray-400" size={18} />
//                 <input
//                   type="text"
//                   placeholder="Full Name"
//                   className="w-full rounded-xl bg-black/40 border border-white/10 pl-10 pr-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
//                   required
//                 />
//               </div>
//             </div>

//             {/* Phone */}
//             <div>
//               <label className="text-sm text-gray-300">Contact Number</label>
//               <div className="relative mt-2">
//                 <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
//                 <input
//                   type="tel"
//                   placeholder="+91 98765 43210"
//                   className="w-full rounded-xl bg-black/40 border border-white/10 pl-10 pr-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
//                   required
//                 />
//               </div>
//             </div>

//             {/* Pickup Location with Location Access */}
//             <div>
//               <label className="text-sm text-gray-300">
//                 Pickup Location
//               </label>
//               <div className="relative mt-2 flex items-center">
//                 <button
//                   type="button"
//                   onClick={getCurrentLocation}
//                   className="absolute left-3 text-blue-500 hover:scale-110 transition"
//                   title="Use current location"
//                 >
//                   {loadingLocation ? "⏳" : <MapPin size={18} />}
//                 </button>

//                 <input
//                   type="text"
//                   placeholder="Hotel / Airport / Address"
//                   value={pickup}
//                   onChange={(e) => setPickup(e.target.value)}
//                   className="w-full rounded-xl bg-black/40 border border-white/10 pl-10 pr-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
//                   required
//                 />
//               </div>
//             </div>

//             {/* Passengers */}
//             <div>
//               <label className="text-sm text-gray-300">
//                 Number of Passengers
//               </label>
//               <div className="relative mt-2">
//                 <Users className="absolute left-3 top-3 text-gray-400" size={18} />
//                 <select
//                   className="w-full rounded-xl bg-black/40 border border-white/10 pl-10 pr-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                   {[1, 2, 3, 4, 5, 6, 7].map((n) => (
//                     <option key={n} value={n}>
//                       {n} Passenger{n > 1 && "s"}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             {/* Special Requests */}
//             <div>
//               <label className="text-sm text-gray-300">
//                 Special Requests (Optional)
//               </label>
//               <div className="relative mt-2">
//                 <MessageSquare
//                   className="absolute left-3 top-3 text-gray-400"
//                   size={18}
//                 />
//                 <textarea
//                   rows="3"
//                   placeholder="Child seat, extra luggage, language preference..."
//                   className="w-full rounded-xl bg-black/40 border border-white/10 pl-10 pr-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500 resize-none"
//                 />
//               </div>
//             </div>

//             {/* Continue */}
//             <Link to="/booking-summary">
//               <motion.button
//                 whileHover={{ scale: 1.03 }}
//                 whileTap={{ scale: 0.97 }}
//                 className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold shadow-lg"
//               >
//                 Continue to Booking Summary
//                 <ArrowRight size={18} />
//               </motion.button>
//             </Link>

//           </form>
//         </motion.div>
//       </div>
//     </section>
//   );
// }


import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Phone,
  MapPin,
  Users,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function TravelBooking() {
  const { state } = useLocation();

  const [pickup, setPickup] = useState(state?.source || "");
  const [destination] = useState(state?.destination || "");
  const [date] = useState(state?.date || "");
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [showLocationPopup, setShowLocationPopup] = useState(false);

  // ✅ Ask location only once
  useEffect(() => {
    const asked = localStorage.getItem("travelLocationAsked");
    if (!asked && !pickup) {
      setShowLocationPopup(true);
      localStorage.setItem("travelLocationAsked", "true");
    }
  }, [pickup]);

  // 📍 Get current location
  const getCurrentLocation = () => {
    setShowLocationPopup(false);

    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    setLoadingLocation(true);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          setPickup(data.display_name || "Current Location");
        } catch {
          alert("Location fetch failed");
        } finally {
          setLoadingLocation(false);
        }
      },
      (err) => {
        alert(err.message);
        setLoadingLocation(false);
      }
    );
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black px-4 py-16 text-white">
      <div className="max-w-4xl mx-auto">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl font-bold">Travel Booking</h1>
          <p className="text-gray-400 mt-2">
            {destination && `Trip to ${destination}`} {date && `on ${date}`}
          </p>
        </motion.div>

        {/* FORM */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">

          <Input label="Traveller Name" icon={User} placeholder="Full Name" />
          <Input label="Contact Number" icon={Phone} placeholder="+91 XXXXX XXXXX" />

          {/* Pickup */}
          <div className="mt-5">
            <label className="text-sm text-gray-300">Pickup Location</label>
            <div className="relative mt-2">
              <button
                type="button"
                onClick={getCurrentLocation}
                className="absolute left-3 top-3 text-blue-500"
              >
                {loadingLocation ? "⏳" : <MapPin size={18} />}
              </button>
              <input
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-3"
                placeholder="Pickup address"
              />
            </div>
          </div>

          {/* Passengers */}
          <div className="mt-5">
            <label className="text-sm text-gray-300">Passengers</label>
            <div className="relative mt-2">
              <Users className="absolute left-3 top-3 text-gray-400" size={18} />
              <select className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-3">
                {[1,2,3,4,5,6].map(n => (
                  <option key={n}>{n} Passenger{n > 1 && "s"}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes */}
          <div className="mt-5">
            <label className="text-sm text-gray-300">Special Request</label>
            <div className="relative mt-2">
              <MessageSquare className="absolute left-3 top-3 text-gray-400" size={18} />
              <textarea
                rows="3"
                className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-3"
                placeholder="Child seat, luggage..."
              />
            </div>
          </div>

          <Link to="/booking-summary">
            <motion.button
              whileHover={{ scale: 1.03 }}
              className="w-full mt-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 rounded-xl font-semibold flex items-center justify-center gap-2"
            >
              Continue <ArrowRight size={18} />
            </motion.button>
          </Link>
        </div>
      </div>

      {/* LOCATION POPUP */}
      <AnimatePresence>
        {showLocationPopup && (
          <motion.div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 max-w-md w-full">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <ShieldCheck className="text-blue-500" /> Enable Location
              </h2>
              <p className="text-gray-400 text-sm mt-3">
                Auto-detect pickup for accurate pricing & drivers.
              </p>
              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => setShowLocationPopup(false)}
                  className="flex-1 py-3 bg-white/10 rounded-xl"
                >
                  Skip
                </button>
                <button
                  onClick={getCurrentLocation}
                  className="flex-1 py-3 bg-blue-600 rounded-xl"
                >
                  Allow
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* INPUT COMPONENT */
function Input({ label, icon: Icon, ...props }) {
  return (
    <div className="mt-5">
      <label className="text-sm text-gray-300">{label}</label>
      <div className="relative mt-2">
        <Icon className="absolute left-3 top-3 text-gray-400" size={18} />
        <input
          {...props}
          className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-3"
        />
      </div>
    </div>
  );
}
