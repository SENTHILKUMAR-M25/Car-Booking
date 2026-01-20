import { Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import NotFound from "./Pages/NotFound";
import SearchTrip from './Pages/SearchTrip'
import TourPackages from "./Pages/TourPackages";
import BookingSummary from "./Pages/BookingSummary";
import TravelBooking from "./Pages/TravelBooking";
import BookingHistory from "./Pages/BookingHistory";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Components */}
        
        {/* Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search-trip" element={<SearchTrip />} />
        <Route path="/packages" element={<TourPackages />} />
        <Route path="/bookings" element={<TravelBooking />} />
        <Route path="/booking-summary" element={<BookingSummary />} />
        <Route path="/booking-history" element={<BookingHistory />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
