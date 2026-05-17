const testimonials = [
  {
    name: "Rahul Sharma",
    review:
      "Absolutely loved the experience. The UI is smooth and the offers are amazing!",
  },

  {
    name: "Priya Mehta",
    review:
      "Planning trips has never been this easy and visually attractive.",
  },

  {
    name: "Aman Verma",
    review:
      "The destination suggestions and discounts are incredible.",
  },
];

function TestimonialsSection() {
  return (
    <section className="bg-slate-950 py-20 px-6">
      
      <div className="text-center mb-14">
        
        <h1 className="text-5xl font-bold">
          What Travelers Say
        </h1>

        <p className="mt-4 text-gray-400 text-lg">
          Trusted by thousands of explorers worldwide.
        </p>

      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:border-cyan-400 transition duration-300"
          >
            <p className="text-gray-300 text-lg leading-relaxed">
              “{item.review}”
            </p>

            <h3 className="mt-6 text-2xl font-bold text-cyan-400">
              {item.name}
            </h3>
          </div>
        ))}

      </div>

    </section>
  );
}

export default TestimonialsSection;