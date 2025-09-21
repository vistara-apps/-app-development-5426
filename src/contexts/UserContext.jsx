import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    email: 'demo@essayflow.ai',
    subscriptionTier: 'Pro',
    createdAt: new Date().toISOString()
  })

  const [isAuthenticated, setIsAuthenticated] = useState(true)

  const login = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
  }

  const updateSubscription = (tier) => {
    setUser(prev => ({ ...prev, subscriptionTier: tier }))
  }

  return (
    <UserContext.Provider value={{
      user,
      isAuthenticated,
      login,
      logout,
      updateSubscription
    }}>
      {children}
    </UserContext.Provider>
  )
}