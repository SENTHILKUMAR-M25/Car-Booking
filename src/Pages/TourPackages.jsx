// import { motion } from "framer-motion";
// import { MapPin, Navigation, Clock, IndianRupee } from "lucide-react";

// const places = [
//   {
//     id: 1,
//     name: "Hill View Point",
//     distance: "12 km",
//     time: "25 mins",
//     price: 500,
//   },
//   {
//     id: 2,
//     name: "Waterfall Park",
//     distance: "18 km",
//     time: "40 mins",
//     price: 800,
//   },
//   {
//     id: 3,
//     name: "Ancient Temple",
//     distance: "8 km",
//     time: "15 mins",
//     price: 300,
//   },
// ];

// export default function TourPackages() {
//   return (
//     <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black px-4 py-16">
//       <div className="max-w-6xl mx-auto">

//         {/* Title */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-12"
//         >
//           <h1 className="text-4xl font-bold text-white">
//             Nearby Sightseeing Packages
//           </h1>
//           <p className="text-gray-400 mt-3">
//             AI-recommended places based on your destination
//           </p>
//         </motion.div>

//         {/* Map Preview */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.5 }}
//           className="mb-12 rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl"
//         >
//           <div className="h-64 flex items-center justify-center text-gray-400">
//             🗺️ Map Preview (Google Maps / Mapbox Integration)
//           </div>
//         </motion.div>

//         {/* Packages */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

//           {places.map((place, index) => (
//             <motion.div
//               key={place.id}
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.15 }}
//               className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-xl"
//             >
//               <h3 className="text-xl font-semibold text-white mb-4">
//                 {place.name}
//               </h3>

//               <div className="space-y-3 text-gray-300 text-sm">
//                 <div className="flex items-center gap-2">
//                   <Navigation size={16} />
//                   <span>{place.distance}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Clock size={16} />
//                   <span>{place.time}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <IndianRupee size={16} />
//                   <span>+ ₹{place.price}</span>
//                 </div>
//               </div>

//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold"
//               >
//                 Add to Trip
//               </motion.button>
//             </motion.div>
//           ))}
//         </div>

//         {/* Continue */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.6 }}
//           className="mt-14 text-center"
//         >
//           <button className="px-10 py-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold shadow-lg">
//             Continue to Booking Summary →
//           </button>
//         </motion.div>

//       </div>
//     </section>
//   );
// }


import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, IndianRupee } from "lucide-react";

export default function TourPackages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userCity, setUserCity] = useState("");

  // 📍 Get User Location & Fetch Nearby Packages
  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        try {
          // ✅ Reverse Geocode to get user city
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          const city = data.address.city || data.address.town || data.address.village || "your area";
          setUserCity(city);

          // ✅ Fetch nearby tourist places (simulate with Overpass API)
          const query = `
            [out:json][timeout:25];
            (
              node["tourism"="attraction"](around:100000, ${latitude}, ${longitude});
              way["tourism"="attraction"](around:100000, ${latitude}, ${longitude});
              relation["tourism"="attraction"](around:100000, ${latitude}, ${longitude});
            );
            out center 10;
          `;

          const overpassRes = await fetch("https://overpass-api.de/api/interpreter", {
            method: "POST",
            body: query,
          });

          const overpassData = await overpassRes.json();

          const nearbyPlaces = overpassData.elements.map((el) => ({
            id: el.id,
            name: el.tags.name || "Tourist Place",
            distance: `${Math.round(
              getDistance(latitude, longitude, el.lat || el.center.lat, el.lon || el.center.lon)
            )} km`,
            time: `${Math.round(
              getDistance(latitude, longitude, el.lat || el.center.lat, el.lon || el.center.lon) / 40 * 60
            )} mins`,
            price: Math.floor(Math.random() * 2000) + 500, // Simulate price
          }));

          // Show minimum 3 places
          setPackages(nearbyPlaces.slice(0, 3));
        } catch (err) {
          alert("Unable to fetch nearby tourist places");
          console.error(err);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        alert("Location access denied");
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  // Haversine formula for distance in km
  const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black px-4 py-16 text-white">
      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold">
            Nearby Tourist Packages
          </h1>
          <p className="text-gray-400 mt-3">
            {userCity ? `Places within 100 km from ${userCity}` : "Detecting your location..."}
          </p>
        </motion.div>

        {/* LOADING */}
        {loading && (
          <div className="text-center text-gray-400">
            📍 Detecting nearby tourist places...
          </div>
        )}

        {/* PACKAGES */}
        <div className="grid md:grid-cols-3 gap-6">
          {!loading &&
            packages.map((place, index) => (
              <motion.div
                key={place.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-xl"
              >
                <h3 className="text-xl font-semibold mb-4">{place.name}</h3>

                <div className="space-y-3 text-gray-300 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span>{place.distance}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span>{place.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <IndianRupee size={16} />
                    <span>₹ {place.price}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 font-semibold"
                >
                  Add to Trip
                </motion.button>
              </motion.div>
            ))}
        </div>

        {/* CONTINUE */}
        {!loading && packages.length > 0 && (
          <div className="mt-14 text-center">
            <button className="px-10 py-4 rounded-xl bg-green-600 hover:bg-green-700 font-semibold shadow-lg">
              Continue to Booking Summary →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
