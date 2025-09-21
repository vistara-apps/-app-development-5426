import React, { useState } from 'react'
import { Menu, User, Settings, LogOut, Crown } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import SubscriptionModal from './SubscriptionModal'

const Header = ({ onToggleSidebar }) => {
  const { user, logout } = useUser()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false)

  const getTierColor = (tier) => {
    switch (tier) {
      case 'Basic': return 'text-yellow-600'
      case 'Pro': return 'text-blue-600'
      case 'Premium': return 'text-purple-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <>
      <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-4 lg:px-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={onToggleSidebar}
            className="p-2 hover:bg-bg rounded-md transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">E</span>
            </div>
            <h1 className="text-xl font-semibold text-text">EssayFlow AI</h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowSubscriptionModal(true)}
            className="hidden sm:flex items-center space-x-2 px-3 py-1.5 bg-accent/10 text-accent rounded-md hover:bg-accent/20 transition-colors"
          >
            <Crown className="h-4 w-4" />
            <span className="text-sm font-medium">{user?.subscriptionTier}</span>
          </button>

          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-2 p-2 hover:bg-bg rounded-md transition-colors"
            >
              <User className="h-5 w-5" />
              <span className="hidden sm:block text-sm font-medium">{user?.email}</span>
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-surface rounded-md shadow-modal border border-border py-1 z-50">
                <div className="px-3 py-2 border-b border-border">
                  <p className="text-sm font-medium text-text">{user?.email}</p>
                  <p className={`text-xs ${getTierColor(user?.subscriptionTier)}`}>
                    {user?.subscriptionTier} Plan
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowSubscriptionModal(true)
                    setShowUserMenu(false)
                  }}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-bg flex items-center space-x-2"
                >
                  <Settings className="h-4 w-4" />
                  <span>Subscription</span>
                </button>
                <button
                  onClick={() => {
                    logout()
                    setShowUserMenu(false)
                  }}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-bg flex items-center space-x-2 text-red-600"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {showSubscriptionModal && (
        <SubscriptionModal onClose={() => setShowSubscriptionModal(false)} />
      )}
    </>
  )
}

export default Header