import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Clinic Management
            </h1>
            <p className="text-gray-600 mt-1">Welcome, {user?.name}</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* User Info Card */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Account Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-600">Name</p>
              <p className="text-lg font-medium text-gray-900">{user?.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="text-lg font-medium text-gray-900">{user?.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Role</p>
              <p className="text-lg font-medium text-blue-600 capitalize">
                {user?.role}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/patients"
            className="bg-white rounded-lg shadow p-8 hover:shadow-lg transition transform hover:scale-105"
          >
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">
              Patients
            </h3>
            <p className="text-gray-600">
              Manage patient records, medical history, and appointments
            </p>
          </Link>

          <Link
            to="/appointments"
            className="bg-white rounded-lg shadow p-8 hover:shadow-lg transition transform hover:scale-105"
          >
            <div className="text-4xl mb-4">📅</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">
              Appointments
            </h3>
            <p className="text-gray-600">
              Schedule, manage, and track patient appointments
            </p>
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow p-6 text-white">
            <p className="text-sm opacity-90">Total Patients</p>
            <p className="text-4xl font-bold mt-2">--</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow p-6 text-white">
            <p className="text-sm opacity-90">Appointments Today</p>
            <p className="text-4xl font-bold mt-2">--</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow p-6 text-white">
            <p className="text-sm opacity-90">System Status</p>
            <p className="text-4xl font-bold mt-2">✓</p>
          </div>
        </div>
      </main>
    </div>
  );
}
