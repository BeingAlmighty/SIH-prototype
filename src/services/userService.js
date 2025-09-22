// Simple user database simulation with localStorage persistence
// In a real application, this would be replaced with API calls to a backend

const defaultUsers = [
  { id: 1, username: 'admin', password: 'admin123', userType: 'admin', status: 'active' },
  { id: 2, username: 'stationmaster', password: 'station123', userType: 'stationMaster', status: 'active' },
  { id: 3, username: 'controller', password: 'section123', userType: 'sectionController', status: 'active' }
]

// Load users from localStorage or use default users
const loadUsersFromStorage = () => {
  try {
    const storedUsers = localStorage.getItem('railwayUsers')
    if (storedUsers) {
      return JSON.parse(storedUsers)
    }
  } catch (error) {
    console.error('Error loading users from localStorage:', error)
  }
  return defaultUsers
}

// Save users to localStorage
const saveUsersToStorage = (users) => {
  try {
    localStorage.setItem('railwayUsers', JSON.stringify(users))
  } catch (error) {
    console.error('Error saving users to localStorage:', error)
  }
}

// Load users and next ID from localStorage
let users = loadUsersFromStorage()
let nextId = Math.max(...users.map(u => u.id)) + 1

export const userService = {
  // Get all users
  getAllUsers: () => {
    return [...users]
  },

  // Get user by username
  getUserByUsername: (username) => {
    return users.find(user => user.username === username)
  },

  // Add new user
  addUser: (userData) => {
    // Check if username already exists
    if (users.find(user => user.username === userData.username)) {
      throw new Error('Username already exists')
    }

    const newUser = {
      id: nextId++,
      username: userData.username,
      password: userData.password,
      userType: userData.userType,
      status: 'active'
    }

    users.push(newUser)
    saveUsersToStorage(users) // Persist to localStorage
    return newUser
  },

  // Update user
  updateUser: (userId, updateData) => {
    const userIndex = users.findIndex(user => user.id === userId)
    if (userIndex === -1) {
      throw new Error('User not found')
    }

    users[userIndex] = { ...users[userIndex], ...updateData }
    saveUsersToStorage(users) // Persist to localStorage
    return users[userIndex]
  },

  // Delete user
  deleteUser: (userId) => {
    const userIndex = users.findIndex(user => user.id === userId)
    if (userIndex === -1) {
      throw new Error('User not found')
    }

    // Don't allow deleting the admin user
    if (users[userIndex].userType === 'admin') {
      throw new Error('Cannot delete admin user')
    }

    users.splice(userIndex, 1)
    saveUsersToStorage(users) // Persist to localStorage
    return true
  },

  // Toggle user status
  toggleUserStatus: (userId) => {
    const user = users.find(user => user.id === userId)
    if (!user) {
      throw new Error('User not found')
    }

    // Don't allow deactivating the admin user
    if (user.userType === 'admin') {
      throw new Error('Cannot deactivate admin user')
    }

    user.status = user.status === 'active' ? 'inactive' : 'active'
    saveUsersToStorage(users) // Persist to localStorage
    return user
  },

  // Authenticate user
  authenticateUser: (username, password) => {
    const user = users.find(u => 
      u.username === username && 
      u.password === password && 
      u.status === 'active'
    )
    
    if (user) {
      return {
        username: user.username,
        userType: user.userType
      }
    }
    
    return null
  },

  // Reset to default users (for testing/development)
  resetToDefaults: () => {
    users = [...defaultUsers]
    nextId = 4
    saveUsersToStorage(users)
    return users
  }
}
