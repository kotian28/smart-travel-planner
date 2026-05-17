import { Link } from "react-router-dom";
import { FaPlaneDeparture } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
      
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <FaPlaneDeparture className="text-cyan-400 text-2xl" />

          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            SmartTrip
          </h1>
        </div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8 text-white font-medium">
          <Link to="/" className="hover:text-cyan-400 transition">
            Home
          </Link>

          <Link to="/explore" className="hover:text-cyan-400 transition">
            Explore
          </Link>

          <Link to="/dashboard" className="hover:text-cyan-400 transition">
            Dashboard
          </Link>

          <Link to="/login" className="hover:text-cyan-400 transition">
            Login
          </Link>
        </div>

        {/* CTA Button */}
        <button className="bg-gradient-to-r from-blue-600 to-cyan-400 px-5 py-2 rounded-full text-white font-semibold hover:scale-105 transition duration-300">
          Book Now
        </button>

      </div>
    </nav>
  );
}

export default Navbar;