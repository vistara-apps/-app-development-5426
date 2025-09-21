import React, { useState } from 'react'
import { X, FileText } from 'lucide-react'
import { useEssay } from '../contexts/EssayContext'

const NewEssayModal = ({ onClose }) => {
  const { createEssay } = useEssay()
  const [title, setTitle] = useState('')
  const [topic, setTopic] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !topic.trim()) return
    
    createEssay(title.trim(), topic.trim())
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-modal max-w-md w-full animate-slide-up">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-text">Create New Essay</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-bg rounded-md transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Essay Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a descriptive title for your essay"
              className="input"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Topic or Prompt
            </label>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Describe the topic, question, or prompt for your essay"
              className="textarea"
              rows={3}
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim() || !topic.trim()}
              className="btn-primary"
            >
              Create Essay
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default NewEssayModal