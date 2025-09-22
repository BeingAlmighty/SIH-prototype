import React from 'react'
import { useNavigate } from 'react-router-dom'

const StationMasterDashboard = ({ user, onLogout }) => {
  const navigate = useNavigate()
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-sm border-b border-gray-700 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-white">Station Master Dashboard</h1>
              <p className="text-gray-300 text-lg">Welcome, {user}</p>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => navigate('/sim')}
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-6 py-3 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Railway Simulation
              </button>
              <button
                onClick={onLogout}
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 px-6 py-3 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Welcome Message */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200 p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to Your Station Control Center</h2>
          <p className="text-gray-600 text-lg">Monitor your assigned railway station, manage platforms, and coordinate with Section Controller.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200 p-8">
            <div className="flex items-center">
              <div className="p-4 rounded-2xl bg-green-500 text-white shadow-lg">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div className="ml-6">
                <p className="text-sm text-gray-600 font-semibold">Trains at Station</p>
                <p className="text-3xl font-bold text-gray-900">12</p>
              </div>
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200 p-8">
            <div className="flex items-center">
              <div className="p-4 rounded-2xl bg-blue-500 text-white shadow-lg">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div className="ml-6">
                <p className="text-sm text-gray-600 font-semibold">Platform Assignments</p>
                <p className="text-3xl font-bold text-gray-900">5</p>
              </div>
            </div>
          </div>
        </div>

        {/* User Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Station Control */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200">
            <div className="px-8 py-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Station Control</h2>
            </div>
            <div className="p-8">
              <div className="space-y-4">
                <button className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4 px-6 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  Monitor Platforms
                </button>
                <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-4 px-6 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  Assign Platforms
                </button>
                <button className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white py-4 px-6 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  Station Announcements
                </button>
              </div>
            </div>
          </div>

          {/* Communication */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200">
            <div className="px-8 py-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Communication</h2>
            </div>
            <div className="p-8">
              <div className="space-y-4">
                <button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 px-6 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  Report to Section Controller
                </button>
                <button className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-4 px-6 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  Emergency Alert
                </button>
                <button className="w-full bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white py-4 px-6 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  View Instructions
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Station Activity */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200 mb-10">
          <div className="px-8 py-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Recent Station Activity</h2>
          </div>
          <div className="p-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border-l-4 border-green-400">
                <div>
                  <p className="text-sm font-semibold text-green-800">Train Arrived</p>
                  <p className="text-xs text-green-600 font-medium">Express Train 12345 arrived at Platform 2</p>
                </div>
                <span className="text-xs text-green-500 font-semibold">1 hour ago</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border-l-4 border-blue-400">
                <div>
                  <p className="text-sm font-semibold text-blue-800">Platform Assigned</p>
                  <p className="text-xs text-blue-600 font-medium">Platform 3 assigned to incoming freight train</p>
                </div>
                <span className="text-xs text-blue-500 font-semibold">2 hours ago</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-xl border-l-4 border-yellow-400">
                <div>
                  <p className="text-sm font-semibold text-yellow-800">Announcement Made</p>
                  <p className="text-xs text-yellow-600 font-medium">Passenger announcement for delayed train 67890</p>
                </div>
                <span className="text-xs text-yellow-500 font-semibold">3 hours ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Limited Access Notice */}
        <div className="bg-orange-50 border-2 border-orange-200 rounded-2xl p-6 shadow-lg">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-6 w-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-bold text-orange-800">Station Master Access Level</h3>
              <div className="mt-2 text-sm text-orange-700 font-medium">
                <p>You have station-level access. Section Controller functions are not available to your account type.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default StationMasterDashboard