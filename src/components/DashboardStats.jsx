const stats = [
  {
    title: "Trips Planned",
    value: "12",
  },

  {
    title: "Saved Destinations",
    value: "28",
  },

  {
    title: "Budget Spent",
    value: "₹1.8L",
  },
];

function DashboardStats() {
  return (
    <div className="grid md:grid-cols-3 gap-8">

      {stats.map((item, index) => (

        <div
          key={index}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md"
        >

          <h2 className="text-gray-400 text-lg">
            {item.title}
          </h2>

          <h1 className="text-4xl font-bold mt-4 text-cyan-400">
            {item.value}
          </h1>

        </div>

      ))}

    </div>
  );
}

export default DashboardStats;