import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthState } from './contexts/AuthContext'
import Login from './Login'
import AdminDashboard from './components/AdminDashboard'
import StationMasterDashboard from './components/Controller'
import SectionControllerDashboard from './components/RailwayMaster'
import SimulationPage from './components/SimulationPage'

function App() {
  const { user, userType, isAuthenticated, login, logout } = useAuthState()

  if (!isAuthenticated) {
    return (
      <Router>
        <Routes>
          <Route path="/login" element={<Login onLogin={login} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    )
  }

  return (
    <Router>
      <Routes>
        {/* Simulation route - accessible to all authenticated users */}
        <Route path="/sim" element={<SimulationPage />} />
        
        {/* Dashboard routes based on user type */}
        {userType === 'admin' && (
          <Route path="/dashboard" element={<AdminDashboard user={user} onLogout={logout} />} />
        )}
        {userType === 'stationMaster' && (
          <Route path="/dashboard" element={<StationMasterDashboard user={user} onLogout={logout} />} />
        )}
        {userType === 'sectionController' && (
          <Route path="/dashboard" element={<SectionControllerDashboard user={user} onLogout={logout} />} />
        )}
        
        {/* Default redirect to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  )
}

export default App
