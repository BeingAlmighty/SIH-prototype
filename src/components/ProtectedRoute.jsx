import React from 'react'

const ProtectedRoute = ({ children, requiredUserType = null, isAuthenticated, userType }) => {
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-red-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
          <p className="text-gray-600">You need to be logged in to access this page.</p>
        </div>
      </div>
    )
  }

  if (requiredUserType && userType !== requiredUserType) {
    return (
      <div className="min-h-screen bg-red-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
          <p className="text-gray-600">
            You don't have permission to access this page. 
            {requiredUserType === 'sectionController' ? ' Section Controller privileges required.' : ' Station Master privileges required.'}
          </p>
        </div>
      </div>
    )
  }

  return children
}

export default ProtectedRoute
