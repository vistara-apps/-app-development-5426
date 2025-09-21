import React, { useState } from 'react'
import { Plus, FileText, Search, Filter } from 'lucide-react'
import { useEssay } from '../contexts/EssayContext'
import NewEssayModal from './NewEssayModal'

const Sidebar = ({ isOpen }) => {
  const { essays, currentEssay, setCurrentEssay } = useEssay()
  const [showNewEssayModal, setShowNewEssayModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredEssays = essays.filter(essay =>
    essay.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    essay.topic.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  if (!isOpen) return null

  return (
    <>
      <aside className="w-80 bg-surface border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <button
            onClick={() => setShowNewEssayModal(true)}
            className="w-full btn-primary flex items-center justify-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>New Essay</span>
          </button>
        </div>

        <div className="p-4 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text/50" />
            <input
              type="text"
              placeholder="Search essays..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            <h3 className="text-sm font-medium text-text/70 mb-3">Recent Essays</h3>
            <div className="space-y-2">
              {filteredEssays.length === 0 ? (
                <p className="text-sm text-text/50 text-center py-8">
                  {searchTerm ? 'No essays found' : 'No essays yet'}
                </p>
              ) : (
                filteredEssays.map(essay => (
                  <button
                    key={essay.essayId}
                    onClick={() => setCurrentEssay(essay)}
                    className={`w-full text-left p-3 rounded-md border transition-colors ${
                      currentEssay?.essayId === essay.essayId
                        ? 'bg-primary/10 border-primary text-primary'
                        : 'bg-surface border-border hover:bg-bg'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <FileText className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-medium truncate">{essay.title}</h4>
                        <p className="text-xs text-text/60 truncate mt-1">{essay.topic}</p>
                        <p className="text-xs text-text/50 mt-1">{formatDate(essay.updatedAt)}</p>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </aside>

      {showNewEssayModal && (
        <NewEssayModal onClose={() => setShowNewEssayModal(false)} />
      )}
    </>
  )
}

export default Sidebar