import {
  FaHome,
  FaMapMarkedAlt,
  FaWallet,
  FaHeart,
  FaCog,
} from "react-icons/fa";

function DashboardSidebar() {
  return (
    <div className="bg-slate-900 w-[260px] min-h-screen p-6 border-r border-white/10">

      {/* Logo */}
      <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        SmartTrip
      </h1>

      {/* Menu */}
      <div className="mt-12 flex flex-col gap-6">

        <div className="flex items-center gap-4 text-cyan-400 text-lg cursor-pointer">
          <FaHome />
          <span>Dashboard</span>
        </div>

        <div className="flex items-center gap-4 text-gray-300 hover:text-cyan-400 transition text-lg cursor-pointer">
          <FaMapMarkedAlt />
          <span>My Trips</span>
        </div>

        <div className="flex items-center gap-4 text-gray-300 hover:text-cyan-400 transition text-lg cursor-pointer">
          <FaWallet />
          <span>Budget</span>
        </div>

        <div className="flex items-center gap-4 text-gray-300 hover:text-cyan-400 transition text-lg cursor-pointer">
          <FaHeart />
          <span>Favorites</span>
        </div>

        <div className="flex items-center gap-4 text-gray-300 hover:text-cyan-400 transition text-lg cursor-pointer">
          <FaCog />
          <span>Settings</span>
        </div>

      </div>

    </div>
  );
}

export default DashboardSidebar;