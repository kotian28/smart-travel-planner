function StatsSection() {
  return (
    <section className="bg-blue-900 py-20 px-6">

      <div className="grid md:grid-cols-3 gap-10 text-center max-w-6xl mx-auto">

        <div>
          <h1 className="text-6xl font-bold text-white">
            5000+
          </h1>

          <p className="mt-4 text-xl text-white">
            Happy Travelers
          </p>
        </div>

        <div>
          <h1 className="text-6xl font-bold text-white">
            120+
          </h1>

          <p className="mt-4 text-xl text-white">
            Destinations
          </p>
        </div>

        <div>
          <h1 className="text-6xl font-bold text-white">
            2500+
          </h1>

          <p className="mt-4 text-xl text-white">
            Trips Booked
          </p>
        </div>

      </div>

    </section>
  );
}

export default StatsSection;