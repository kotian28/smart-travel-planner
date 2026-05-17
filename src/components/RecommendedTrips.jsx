import DashboardSidebar from "../components/DashboardSidebar";
import DashboardStats from "../components/DashboardStats";
import SavedTrips from "../components/SavedTrips";

function Dashboard() {
  return (
    <div className="bg-slate-950 text-white min-h-screen flex">

      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <div className="flex-1 p-10">

        {/* Welcome */}
        <div className="mb-10">

          <h1 className="text-5xl font-bold">
            Welcome Back 👋
          </h1>

          <p className="mt-4 text-gray-400 text-lg">
            Plan smarter journeys and manage your travel experiences.
          </p>

        </div>

        {/* Stats */}
        <DashboardStats />

        {/* Saved Trips */}
        <SavedTrips />

      </div>

    </div>
  );
}

export default Dashboard;