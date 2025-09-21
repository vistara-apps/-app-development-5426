import React, { useState } from 'react'
import { Edit3, Plus, Copy, RefreshCw } from 'lucide-react'
import { useEssay } from '../contexts/EssayContext'
import { aiService } from '../services/aiService'

const ParagraphGenerator = () => {
  const { currentEssay, updateEssay } = useEssay()
  const [outlinePoint, setOutlinePoint] = useState('')
  const [context, setContext] = useState('')
  const [generatedParagraph, setGeneratedParagraph] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [paragraphs, setParagraphs] = useState(currentEssay?.draftContent?.split('\n\n').filter(p => p.trim()) || [])

  const handleGenerateParagraph = async () => {
    if (!outlinePoint.trim()) return
    
    setIsGenerating(true)
    try {
      const paragraph = await aiService.generateParagraph(outlinePoint, context)
      setGeneratedParagraph(paragraph)
    } catch (error) {
      console.error('Error generating paragraph:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleAddParagraph = () => {
    if (!generatedParagraph.trim()) return
    
    const newParagraphs = [...paragraphs, generatedParagraph]
    setParagraphs(newParagraphs)
    updateEssay(currentEssay.essayId, { draftContent: newParagraphs.join('\n\n') })
    
    // Clear inputs
    setOutlinePoint('')
    setContext('')
    setGeneratedParagraph('')
  }

  const handleCopyParagraph = () => {
    navigator.clipboard.writeText(generatedParagraph)
  }

  const handleDeleteParagraph = (index) => {
    const newParagraphs = paragraphs.filter((_, i) => i !== index)
    setParagraphs(newParagraphs)
    updateEssay(currentEssay.essayId, { draftContent: newParagraphs.join('\n\n') })
  }

  const outlinePoints = currentEssay?.outline || []

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text">Thematic Paragraph Generator</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Outline Point or Topic
            </label>
            <div className="space-y-2">
              <input
                type="text"
                value={outlinePoint}
                onChange={(e) => setOutlinePoint(e.target.value)}
                placeholder="Enter the main point or topic for this paragraph..."
                className="input"
              />
              {outlinePoints.length > 0 && (
                <div className="text-sm text-text/60">
                  <span className="font-medium">Quick select from outline:</span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {outlinePoints.slice(0, 5).map((point, index) => (
                      <button
                        key={index}
                        onClick={() => setOutlinePoint(point)}
                        className="px-2 py-1 bg-accent/10 text-accent rounded text-xs hover:bg-accent/20 transition-colors"
                      >
                        {point.substring(0, 50)}...
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Additional Context (Optional)
            </label>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Provide any additional context, examples, or specific direction for this paragraph..."
              className="textarea"
              rows={3}
            />
          </div>

          <button
            onClick={handleGenerateParagraph}
            disabled={isGenerating || !outlinePoint.trim()}
            className="btn-primary flex items-center space-x-2"
          >
            {isGenerating ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <Edit3 className="h-4 w-4" />
            )}
            <span>{isGenerating ? 'Generating...' : 'Generate Paragraph'}</span>
          </button>
        </div>
      </div>

      {generatedParagraph && (
        <div className="card p-6 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-md font-semibold text-text">Generated Paragraph</h3>
            <div className="flex space-x-2">
              <button
                onClick={handleCopyParagraph}
                className="btn-secondary flex items-center space-x-2"
              >
                <Copy className="h-4 w-4" />
                <span>Copy</span>
              </button>
              <button
                onClick={handleAddParagraph}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add to Essay</span>
              </button>
            </div>
          </div>
          <div className="bg-bg rounded-md p-4">
            <p className="text-text leading-relaxed">{generatedParagraph}</p>
          </div>
        </div>
      )}

      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-md font-semibold text-text">Essay Draft</h3>
          <span className="text-sm text-text/60">
            {paragraphs.length} paragraph{paragraphs.length !== 1 ? 's' : ''}
          </span>
        </div>

        {paragraphs.length === 0 ? (
          <div className="text-center py-8 text-text/50">
            <Edit3 className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No paragraphs yet. Generate your first paragraph above.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {paragraphs.map((paragraph, index) => (
              <div key={index} className="bg-bg rounded-md p-4 border border-border">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-medium text-text/70">Paragraph {index + 1}</span>
                  <button
                    onClick={() => handleDeleteParagraph(index)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Delete
                  </button>
                </div>
                <p className="text-text leading-relaxed">{paragraph}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ParagraphGenerator