import { useState, useEffect } from 'react'

export const useAuthState = () => {
  const [user, setUser] = useState(null)
  const [userType, setUserType] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const login = (type, username) => {
    setUserType(type)
    setUser(username)
    setIsAuthenticated(true)

    localStorage.setItem('user', JSON.stringify({ type, username }))
  }

  const logout = () => {
    setUser(null)
    setUserType(null)
    setIsAuthenticated(false)
    localStorage.removeItem('user')
  }

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        const { type, username } = JSON.parse(savedUser)
        setUserType(type)
        setUser(username)
        setIsAuthenticated(true)
      } catch (error) {
        localStorage.removeItem('user')
      }
    }
  }, [])

  return {
    user,
    userType,
    isAuthenticated,
    login,
    logout
  }
}
