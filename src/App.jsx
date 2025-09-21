import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MainWorkspace from './components/MainWorkspace'
import { UserProvider } from './contexts/UserContext'
import { EssayProvider } from './contexts/EssayContext'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <UserProvider>
      <EssayProvider>
        <div className="min-h-screen bg-bg">
          <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
          <div className="flex h-[calc(100vh-64px)]">
            <Sidebar isOpen={sidebarOpen} />
            <MainWorkspace sidebarOpen={sidebarOpen} />
          </div>
        </div>
      </EssayProvider>
    </UserProvider>
  )
}

export default App