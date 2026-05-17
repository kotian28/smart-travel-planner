import offers from "../data/offers";
import OfferCard from "./OfferCard";

function OffersSection() {
  return (
    <section className="bg-slate-900 py-20 px-6">
      
      {/* Heading */}
      <div className="text-center mb-14">
        
        <h1 className="text-5xl font-bold">
          Exclusive Travel Offers
        </h1>

        <p className="mt-4 text-gray-400 text-lg">
          Unlock premium travel experiences with special discounts.
        </p>

      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        
        {offers.map((offer) => (
          <OfferCard key={offer.id} offer={offer} />
        ))}

      </div>

    </section>
  );
}

export default OffersSection;