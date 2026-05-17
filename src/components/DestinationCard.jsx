import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

function DestinationCard({ destination }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="relative overflow-hidden rounded-3xl group cursor-pointer"
    >
      {/* Image */}
      <img
        src={destination.image}
        alt={destination.name}
        className="h-[400px] w-full object-cover transition duration-500 group-hover:scale-110"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

      {/* Content */}
      <div className="absolute bottom-0 p-6 w-full">
        
        {/* Discount */}
        <span className="bg-cyan-400 text-black px-3 py-1 rounded-full text-sm font-bold">
          {destination.discount}
        </span>

        <div className="mt-4 flex justify-between items-center">
          
          <div>
            <h2 className="text-3xl font-bold text-white">
              {destination.name}
            </h2>

            <p className="text-gray-300 mt-1">
              Starting from {destination.price}
            </p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-2 rounded-full">
            <FaStar className="text-yellow-400" />
            <span className="text-white font-semibold">
              {destination.rating}
            </span>
          </div>

        </div>

      </div>
    </motion.div>
  );
}

export default DestinationCard;