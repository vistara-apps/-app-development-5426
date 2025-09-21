import React, { useState } from 'react'
import { PenTool, Copy, RefreshCw } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Input from '../ui/Input'
import { useEssay } from '../../context/EssayContext'
import { useOpenAI } from '../../context/OpenAIContext'

const ParagraphGenerator = () => {
  const { currentEssay, updateCurrentEssay } = useEssay()
  const { generateCompletion, isConfigured } = useOpenAI()
  const [selectedPoint, setSelectedPoint] = useState('')
  const [keyIdeas, setKeyIdeas] = useState('')
  const [generatedParagraph, setGeneratedParagraph] = useState('')
  const [loading, setLoading] = useState(false)

  const generateParagraph = async () => {
    if (!selectedPoint.trim() && !keyIdeas.trim()) {
      alert('Please provide either an outline point or key ideas for the paragraph')
      return
    }

    if (!isConfigured) {
      alert('Please configure your OpenAI API key in Settings first')
      return
    }

    setLoading(true)
    try {
      const context = currentEssay.topic ? `Essay topic: "${currentEssay.topic}"` : ''
      const point = selectedPoint || keyIdeas
      
      const messages = [
        {
          role: 'system',
          content: 'You are an expert academic writer. Create well-structured, coherent paragraphs that flow naturally and support the main argument. Use appropriate academic tone and ensure proper transitions.'
        },
        {
          role: 'user',
          content: `Write a compelling academic paragraph based on the following:

          ${context}
          
          Main point to develop: "${point}"
          Key ideas to include: "${keyIdeas}"
          
          Requirements:
          - Write a full paragraph (150-250 words)
          - Include a clear topic sentence
          - Provide supporting evidence or examples
          - End with a concluding sentence that ties back to the main argument
          - Use formal academic tone
          - Ensure smooth flow and logical structure`
        }
      ]

      const response = await generateCompletion(messages, 500)
      setGeneratedParagraph(response.trim())
    } catch (error) {
      console.error('Error generating paragraph:', error)
      alert('Failed to generate paragraph. Please check your API key and try again.')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedParagraph)
    alert('Paragraph copied to clipboard!')
  }

  const addToEssay = () => {
    const currentContent = currentEssay.content || ''
    const newContent = currentContent + (currentContent ? '\n\n' : '') + generatedParagraph
    
    updateCurrentEssay({
      content: newContent
    })
    
    alert('Paragraph added to your essay!')
  }

  const regenerateParagraph = () => {
    if (selectedPoint.trim() || keyIdeas.trim()) {
      generateParagraph()
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <PenTool className="w-8 h-8 text-primary" />
          <h1 className="text-5xl font-bold text-text">Thematic Paragraph Generator</h1>
        </div>
        <p className="text-base leading-7 text-text/60 max-w-2xl mx-auto">
          Create initial draft paragraphs based on your outline points and key ideas. 
          Overcome writer's block and accelerate your content creation process.
        </p>
      </div>

      {/* Input Form */}
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Outline Points Selector */}
        {currentEssay.outline.length > 0 && (
          <Card>
            <h3 className="text-lg font-medium text-text mb-4">Select from Your Outline</h3>
            <div className="space-y-2">
              {currentEssay.outline.map((point, index) => (
                <button
                  key={point.id}
                  onClick={() => setSelectedPoint(point.text)}
                  className={`
                    w-full text-left p-3 rounded-lg border transition-colors
                    ${selectedPoint === point.text
                      ? 'bg-accent/10 border-accent/50 text-accent'
                      : 'border-border hover:bg-bg'
                    }
                    ${point.level === 1 ? 'ml-4' : ''}
                  `}
                >
                  <span className={point.level === 0 ? 'font-medium' : ''}>
                    {point.text}
                  </span>
                </button>
              ))}
            </div>
          </Card>
        )}

        {/* Manual Input */}
        <Card>
          <div className="space-y-4">
            <Input
              label="Main Point or Topic Sentence"
              value={selectedPoint}
              onChange={(e) => setSelectedPoint(e.target.value)}
              placeholder="Enter the main point you want to develop..."
            />
            
            <Input
              label="Key Ideas to Include (optional)"
              variant="textarea"
              value={keyIdeas}
              onChange={(e) => setKeyIdeas(e.target.value)}
              placeholder="List specific ideas, examples, or evidence you want to include in this paragraph..."
              rows={3}
            />
            
            <Button
              onClick={generateParagraph}
              loading={loading}
              className="w-full"
              disabled={(!selectedPoint.trim() && !keyIdeas.trim()) || !isConfigured}
            >
              {loading ? 'Generating Paragraph...' : 'Generate Paragraph'}
            </Button>
            
            {!isConfigured && (
              <p className="text-sm text-red-500 text-center">
                Configure your OpenAI API key in Settings to use AI features
              </p>
            )}
          </div>
        </Card>
      </div>

      {/* Generated Paragraph */}
      {generatedParagraph && (
        <Card className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-text">Generated Paragraph</h2>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={regenerateParagraph}
              >
                <RefreshCw size={16} />
                Regenerate
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={copyToClipboard}
              >
                <Copy size={16} />
                Copy
              </Button>
              <Button
                size="sm"
                onClick={addToEssay}
              >
                Add to Essay
              </Button>
            </div>
          </div>
          
          <div className="prose max-w-none">
            <div className="p-4 bg-bg rounded-lg border border-border">
              <p className="text-base leading-7 text-text whitespace-pre-wrap">
                {generatedParagraph}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Current Essay Content */}
      {currentEssay.content && (
        <Card className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-text mb-4">Your Essay Content</h2>
          <div className="prose max-w-none">
            <div className="p-4 bg-bg rounded-lg border border-border">
              <p className="text-base leading-7 text-text whitespace-pre-wrap">
                {currentEssay.content}
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

export default ParagraphGenerator