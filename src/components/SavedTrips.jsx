const trips = [
  {
    place: "Bali",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2070&auto=format&fit=crop",
  },

  {
    place: "Dubai",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop",
  },
];

function SavedTrips() {
  return (
    <div className="mt-14">

      <h1 className="text-3xl font-bold mb-8">
        Saved Trips
      </h1>

      <div className="grid md:grid-cols-2 gap-8">

        {trips.map((trip, index) => (

          <div
            key={index}
            className="relative overflow-hidden rounded-3xl"
          >

            <img
              src={trip.image}
              alt={trip.place}
              className="h-[300px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/40"></div>

            <div className="absolute bottom-0 p-6">
              <h2 className="text-3xl font-bold">
                {trip.place}
              </h2>
            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default SavedTrips;