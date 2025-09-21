import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import { EssayProvider } from './context/EssayContext'
import { OpenAIProvider } from './context/OpenAIContext'

function App() {
  const [activeTab, setActiveTab] = useState('outline')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <OpenAIProvider>
      <EssayProvider>
        <div className="min-h-screen bg-bg flex">
          {/* Mobile overlay */}
          {sidebarOpen && (
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}
          
          {/* Sidebar */}
          <Sidebar 
            activeTab={activeTab} 
            setActiveTab={setActiveTab}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
          
          {/* Main Content */}
          <MainContent 
            activeTab={activeTab}
            onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          />
        </div>
      </EssayProvider>
    </OpenAIProvider>
  )
}

export default App