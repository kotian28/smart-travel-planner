import { motion } from "framer-motion";

function OfferCard({ offer }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-cyan-500 to-blue-700 shadow-2xl"
    >
      {/* Glow Effect */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative z-10">
        
        <h2 className="text-3xl font-bold text-white">
          {offer.title}
        </h2>

        <p className="mt-4 text-white/80 text-lg">
          {offer.description}
        </p>

        {/* Coupon */}
        <div className="mt-6 inline-block bg-white text-black px-5 py-2 rounded-full font-bold tracking-wide">
          {offer.code}
        </div>

      </div>
    </motion.div>
  );
}

export default OfferCard;