import React from 'react'
import { Menu } from 'lucide-react'
import OutlineBuilder from './features/OutlineBuilder'
import ParagraphGenerator from './features/ParagraphGenerator'
import GrammarChecker from './features/GrammarChecker'
import ParaphrasingTool from './features/ParaphrasingTool'
import Settings from './features/Settings'

const MainContent = ({ activeTab, onMenuToggle }) => {
  const renderContent = () => {
    switch (activeTab) {
      case 'outline':
        return <OutlineBuilder />
      case 'paragraph':
        return <ParagraphGenerator />
      case 'grammar':
        return <GrammarChecker />
      case 'paraphrase':
        return <ParaphrasingTool />
      case 'settings':
        return <Settings />
      default:
        return <OutlineBuilder />
    }
  }

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      {/* Mobile Header */}
      <div className="lg:hidden bg-surface border-b border-border p-4">
        <button
          onClick={onMenuToggle}
          className="p-2 hover:bg-bg rounded-md transition-colors"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 py-8 md:px-6 md:py-16">
          {renderContent()}
        </div>
      </main>
    </div>
  )
}

export default MainContent