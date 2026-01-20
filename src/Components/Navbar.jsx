import { NavLink, Link } from "react-router-dom";
import { Menu, X, Globe, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Search Trip", path: "/search-trip" },
    { name: "Tour Packages", path: "/packages" },
    { name: "Bookings", path: "/bookings" },
  ];

  const linkClass = ({ isActive }) =>
    `relative px-4 py-2 font-medium transition
     ${isActive ? "text-blue-500" : "text-gray-300 hover:text-white"}`;

  return (
    <header
      className={`fixed top-0 z-50 w-full transition ${
        scrolled
          ? "bg-black/80 backdrop-blur border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-white tracking-wide">
          🚗 Car<span className="text-blue-500">Go</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink key={link.name} to={link.path} className={linkClass}>
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Section */}
        <div className="hidden md:flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-white/10">
            <Globe className="w-5 h-5 text-gray-300" />
          </button>

          <Link
            to="/login"
            className="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm"
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-black/95 backdrop-blur border-t border-white/10"
          >
            <nav className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className="text-gray-300 hover:text-white"
                >
                  {link.name}
                </NavLink>
              ))}

              <Link
                to="/login"
                className="mt-2 flex items-center gap-2 text-white"
              >
                <User className="w-4 h-4" /> Login
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
