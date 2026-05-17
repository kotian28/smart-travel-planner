import { motion } from "framer-motion";

function HeroSection() {
  return (
    <section
      className="h-screen bg-cover bg-center relative flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2070&auto=format&fit=crop')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-6"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
          Discover Your
          <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Next Adventure
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto">
          Explore destinations, discover amazing travel deals,
          and plan unforgettable journeys with SmartTrip.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
          
          <button className="bg-gradient-to-r from-blue-600 to-cyan-400 px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition duration-300 shadow-lg shadow-cyan-500/30">
            Explore Trips
          </button>

          <button className="border border-white/30 bg-white/10 backdrop-blur-md px-8 py-4 rounded-full text-lg hover:bg-white/20 transition">
            View Offers
          </button>

        </div>

      </motion.div>
    </section>
  );
}

export default HeroSection;