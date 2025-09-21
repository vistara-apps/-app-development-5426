import React from 'react'
import { FileText, PenTool, CheckCircle, RefreshCw, Plus, Settings, X } from 'lucide-react'
import { useEssay } from '../context/EssayContext'

const navigationItems = [
  { id: 'outline', label: 'Outline Builder', icon: FileText },
  { id: 'paragraph', label: 'Paragraph Generator', icon: PenTool },
  { id: 'grammar', label: 'Grammar Checker', icon: CheckCircle },
  { id: 'paraphrase', label: 'Paraphrasing Tool', icon: RefreshCw },
]

const Sidebar = ({ activeTab, setActiveTab, isOpen, onClose }) => {
  const { essays, currentEssay, loadEssay, createNewEssay } = useEssay()

  const handleNewEssay = () => {
    createNewEssay('New Essay', '')
    setActiveTab('outline')
    onClose()
  }

  const handleLoadEssay = (essayId) => {
    loadEssay(essayId)
    onClose()
  }

  return (
    <>
      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-80 
        bg-surface border-r border-border
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-text">EssayFlow AI</h1>
                <p className="text-sm text-text/60 mt-1">Craft compelling essays effortlessly</p>
              </div>
              <button
                onClick={onClose}
                className="lg:hidden p-2 hover:bg-bg rounded-md transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* New Essay Button */}
          <div className="p-4">
            <button
              onClick={handleNewEssay}
              className="w-full flex items-center gap-3 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              <Plus size={20} />
              <span className="font-medium">New Essay</span>
            </button>
          </div>

          {/* Navigation */}
          <nav className="px-4 pb-4">
            <div className="space-y-1">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id)
                      onClose()
                    }}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors
                      ${activeTab === item.id
                        ? 'bg-accent/10 text-accent border border-accent/20'
                        : 'hover:bg-bg text-text/70 hover:text-text'
                      }
                    `}
                  >
                    <Icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </button>
                )
              })}
            </div>
          </nav>

          {/* Recent Essays */}
          <div className="flex-1 px-4 pb-4 overflow-y-auto">
            <h3 className="text-sm font-medium text-text/60 mb-3">Recent Essays</h3>
            <div className="space-y-2">
              {essays.slice(0, 10).map((essay) => (
                <button
                  key={essay.id}
                  onClick={() => handleLoadEssay(essay.id)}
                  className={`
                    w-full text-left p-3 rounded-lg transition-colors
                    ${currentEssay.id === essay.id
                      ? 'bg-accent/5 border border-accent/20'
                      : 'hover:bg-bg'
                    }
                  `}
                >
                  <div className="font-medium text-sm text-text truncate">{essay.title}</div>
                  <div className="text-xs text-text/50 mt-1">
                    {new Date(essay.updatedAt).toLocaleDateString()}
                  </div>
                </button>
              ))}
              {essays.length === 0 && (
                <div className="text-sm text-text/50 italic">No essays yet</div>
              )}
            </div>
          </div>

          {/* Settings */}
          <div className="p-4 border-t border-border">
            <button
              onClick={() => {
                setActiveTab('settings')
                onClose()
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors
                ${activeTab === 'settings'
                  ? 'bg-accent/10 text-accent'
                  : 'hover:bg-bg text-text/70 hover:text-text'
                }
              `}
            >
              <Settings size={20} />
              <span className="font-medium">Settings</span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Sidebar