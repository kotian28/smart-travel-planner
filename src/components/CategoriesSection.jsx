import {
  FaUmbrellaBeach,
  FaMountain,
  FaCity,
  FaHotel,
} from "react-icons/fa";

import { motion } from "framer-motion";

const categories = [
  {
    icon: <FaUmbrellaBeach />,
    title: "Beach Escapes",
  },

  {
    icon: <FaMountain />,
    title: "Mountain Adventures",
  },

  {
    icon: <FaCity />,
    title: "City Tours",
  },

  {
    icon: <FaHotel />,
    title: "Luxury Stays",
  },
];

function CategoriesSection() {
  return (
    <section className="bg-slate-950 py-20 px-6">
      
      <div className="text-center mb-14">
        <h1 className="text-5xl font-bold">
          Explore By Category
        </h1>

        <p className="mt-4 text-gray-400 text-lg">
          Discover experiences tailored to your travel style.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        
        {categories.map((category, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10 }}
            className="bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-10 text-center hover:border-cyan-400 transition duration-300"
          >
            <div className="text-5xl text-cyan-400 flex justify-center mb-6">
              {category.icon}
            </div>

            <h2 className="text-2xl font-bold">
              {category.title}
            </h2>
          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default CategoriesSection;