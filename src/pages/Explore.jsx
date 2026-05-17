import { useState } from "react";
import recommendations from "../data/recommendations";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

function Explore() {
  const [search, setSearch] = useState("");

  const filteredData = recommendations.filter((item) =>
    item.destination.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-slate-950 min-h-screen text-white">

      <Navbar />

      {/* Header */}
      <div className="pt-32 px-6 text-center">

        <h1 className="text-5xl md:text-6xl font-bold">
          Explore Destinations
        </h1>

        <p className="mt-4 text-gray-400 text-lg">
          Search destinations and discover recommended places.
        </p>

      </div>

      {/* Search Bar */}
      <div className="max-w-3xl mx-auto mt-10 px-6">

        <input
          type="text"
          placeholder="Search destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-5 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md outline-none text-lg"
        />

      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        {filteredData.length > 0 ? (

          filteredData.map((item, index) => (

            <div key={index} className="mb-20">

              <h2 className="text-4xl font-bold mb-8 text-cyan-400">
                {item.destination}
              </h2>

              <div className="grid md:grid-cols-2 gap-10">

                {item.places.map((place, idx) => (

                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.03 }}
                    className="relative overflow-hidden rounded-3xl"
                  >

                    <img
                      src={place.image}
                      alt={place.name}
                      className="h-[400px] w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/40"></div>

                    <div className="absolute bottom-0 p-6">
                      <h3 className="text-3xl font-bold">
                        {place.name}
                      </h3>
                    </div>

                  </motion.div>

                ))}

              </div>

            </div>

          ))

        ) : (

          <div className="text-center mt-20 text-gray-400 text-xl">
            No destinations found.
          </div>

        )}

      </div>

    </div>
  );
}

export default Explore;