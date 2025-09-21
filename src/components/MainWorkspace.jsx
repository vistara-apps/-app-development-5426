import React, { useState } from 'react'
import { useEssay } from '../contexts/EssayContext'
import { FileText, Lightbulb, Edit3, CheckSquare } from 'lucide-react'
import OutlineBuilder from './OutlineBuilder'
import ParagraphGenerator from './ParagraphGenerator'
import GrammarChecker from './GrammarChecker'
import ParaphrasingTool from './ParaphrasingTool'

const MainWorkspace = ({ sidebarOpen }) => {
  const { currentEssay } = useEssay()
  const [activeTab, setActiveTab] = useState('outline')

  const tabs = [
    { id: 'outline', name: 'Outline Builder', icon: FileText, component: OutlineBuilder },
    { id: 'paragraph', name: 'Paragraph Generator', icon: Edit3, component: ParagraphGenerator },
    { id: 'grammar', name: 'Grammar Checker', icon: CheckSquare, component: GrammarChecker },
    { id: 'paraphrase', name: 'Paraphrasing Tool', icon: Lightbulb, component: ParaphrasingTool },
  ]

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component

  if (!currentEssay) {
    return (
      <main className={`flex-1 ${sidebarOpen ? 'ml-0' : 'ml-0'} flex items-center justify-center bg-bg`}>
        <div className="text-center max-w-md">
          <FileText className="h-16 w-16 text-text/30 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-text mb-2">No Essay Selected</h2>
          <p className="text-text/60 mb-6">Create a new essay or select an existing one from the sidebar to get started.</p>
        </div>
      </main>
    )
  }

  return (
    <main className={`flex-1 ${sidebarOpen ? 'ml-0' : 'ml-0'} flex flex-col bg-bg`}>
      <div className="border-b border-border bg-surface">
        <div className="max-w-4xl mx-auto px-4 lg:px-6">
          <div className="py-4">
            <h1 className="text-2xl font-semibold text-text mb-1">{currentEssay.title}</h1>
            <p className="text-text/60">{currentEssay.topic}</p>
          </div>
          
          <div className="flex space-x-0 -mb-px">
            {tabs.map(tab => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-3 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-text/70 hover:text-text hover:border-border'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:block">{tab.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 py-6">
          {ActiveComponent && <ActiveComponent />}
        </div>
      </div>
    </main>
  )
}

export default MainWorkspace