import React, { useState } from 'react'
import { Lightbulb, RefreshCw, Save, Download } from 'lucide-react'
import { useEssay } from '../contexts/EssayContext'
import { aiService } from '../services/aiService'

const OutlineBuilder = () => {
  const { currentEssay, updateEssay } = useEssay()
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedOutline, setGeneratedOutline] = useState(currentEssay?.outline?.join('\n') || '')
  const [essayType, setEssayType] = useState('argumentative')

  const handleGenerateOutline = async () => {
    if (!currentEssay?.topic) return
    
    setIsGenerating(true)
    try {
      const outline = await aiService.generateOutline(currentEssay.topic, essayType)
      setGeneratedOutline(outline)
    } catch (error) {
      console.error('Error generating outline:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSaveOutline = () => {
    const outlineArray = generatedOutline.split('\n').filter(line => line.trim())
    updateEssay(currentEssay.essayId, { outline: outlineArray })
  }

  const essayTypes = [
    { value: 'argumentative', label: 'Argumentative' },
    { value: 'expository', label: 'Expository' },
    { value: 'narrative', label: 'Narrative' },
    { value: 'descriptive', label: 'Descriptive' },
    { value: 'persuasive', label: 'Persuasive' },
  ]

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text">AI-Powered Outline Builder</h2>
          <div className="flex items-center space-x-2">
            <select
              value={essayType}
              onChange={(e) => setEssayType(e.target.value)}
              className="input w-auto min-w-[140px]"
            >
              {essayTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            <button
              onClick={handleGenerateOutline}
              disabled={isGenerating}
              className="btn-primary flex items-center space-x-2"
            >
              {isGenerating ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Lightbulb className="h-4 w-4" />
              )}
              <span>{isGenerating ? 'Generating...' : 'Generate Outline'}</span>
            </button>
          </div>
        </div>
        
        <div className="bg-accent/5 rounded-md p-4 mb-4">
          <p className="text-sm text-text/70">
            <strong>Topic:</strong> {currentEssay?.topic}
          </p>
          <p className="text-sm text-text/70 mt-1">
            <strong>Essay Type:</strong> {essayTypes.find(t => t.value === essayType)?.label}
          </p>
        </div>

        <div className="space-y-4">
          <textarea
            value={generatedOutline}
            onChange={(e) => setGeneratedOutline(e.target.value)}
            placeholder="Your essay outline will appear here. Click 'Generate Outline' to get started, or write your own outline."
            className="textarea min-h-[400px] font-mono text-sm"
          />
          
          <div className="flex justify-between items-center">
            <p className="text-sm text-text/60">
              {generatedOutline.length > 0 && `${generatedOutline.split('\n').filter(line => line.trim()).length} outline points`}
            </p>
            <div className="flex space-x-2">
              <button
                onClick={handleSaveOutline}
                className="btn-secondary flex items-center space-x-2"
                disabled={!generatedOutline.trim()}
              >
                <Save className="h-4 w-4" />
                <span>Save Outline</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-md font-semibold text-text mb-3">Tips for a Strong Outline</h3>
        <ul className="space-y-2 text-sm text-text/70">
          <li className="flex items-start space-x-2">
            <span className="block w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
            <span>Start with a clear thesis statement that presents your main argument</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="block w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
            <span>Organize main points in logical order with supporting evidence</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="block w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
            <span>Include counterarguments and refutations for stronger essays</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="block w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
            <span>Plan smooth transitions between paragraphs</span>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default OutlineBuilder