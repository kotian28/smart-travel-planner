import destinations from "../data/destinations";
import DestinationCard from "./DestinationCard";

function DestinationsSection() {
  return (
    <section className="bg-slate-950 px-6 py-20">
      
      {/* Heading */}
      <div className="text-center mb-14">
        
        <h1 className="text-5xl font-bold">
          Trending Destinations
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          Discover the world’s most loved travel experiences.
        </p>

      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        
        {destinations.map((destination) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
          />
        ))}

      </div>

    </section>
  );
}

export default DestinationsSection;