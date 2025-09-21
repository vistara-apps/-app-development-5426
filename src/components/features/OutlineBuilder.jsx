import React, { useState } from 'react'
import { FileText, Plus, Trash2, Edit3 } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Input from '../ui/Input'
import { useEssay } from '../../context/EssayContext'
import { useOpenAI } from '../../context/OpenAIContext'

const OutlineBuilder = () => {
  const { currentEssay, updateCurrentEssay } = useEssay()
  const { generateCompletion, isConfigured } = useOpenAI()
  const [topic, setTopic] = useState(currentEssay.topic || '')
  const [title, setTitle] = useState(currentEssay.title || '')
  const [loading, setLoading] = useState(false)
  const [editingIndex, setEditingIndex] = useState(-1)
  const [editingText, setEditingText] = useState('')

  const generateOutline = async () => {
    if (!topic.trim()) {
      alert('Please enter a topic for your essay')
      return
    }

    if (!isConfigured) {
      alert('Please configure your OpenAI API key in Settings first')
      return
    }

    setLoading(true)
    try {
      const messages = [
        {
          role: 'system',
          content: 'You are an expert essay writing assistant. Create detailed, well-structured essay outlines that help students organize their thoughts logically. Each outline point should be specific and actionable.'
        },
        {
          role: 'user',
          content: `Create a comprehensive essay outline for the topic: "${topic}". 

          Please provide:
          1. A compelling thesis statement
          2. 5-7 main points that support the thesis
          3. Each main point should have 2-3 sub-points with specific details
          
          Format the response as a simple numbered list without special formatting.`
        }
      ]

      const response = await generateCompletion(messages, 1000)
      
      // Parse the response into outline points
      const lines = response.split('\n').filter(line => line.trim())
      const outlinePoints = lines.map((line, index) => ({
        id: Date.now() + index,
        text: line.trim().replace(/^\d+\.\s*/, '').replace(/^-\s*/, ''),
        level: line.match(/^\d+\./) ? 0 : 1
      }))

      updateCurrentEssay({
        topic,
        title: title || `Essay on ${topic}`,
        outline: outlinePoints
      })
    } catch (error) {
      console.error('Error generating outline:', error)
      alert('Failed to generate outline. Please check your API key and try again.')
    } finally {
      setLoading(false)
    }
  }

  const addCustomPoint = () => {
    const newPoint = {
      id: Date.now(),
      text: 'New outline point',
      level: 0
    }
    
    updateCurrentEssay({
      outline: [...currentEssay.outline, newPoint]
    })
    
    setEditingIndex(currentEssay.outline.length)
    setEditingText('New outline point')
  }

  const deletePoint = (pointId) => {
    updateCurrentEssay({
      outline: currentEssay.outline.filter(point => point.id !== pointId)
    })
  }

  const startEditing = (index, text) => {
    setEditingIndex(index)
    setEditingText(text)
  }

  const saveEdit = () => {
    const updatedOutline = [...currentEssay.outline]
    updatedOutline[editingIndex].text = editingText
    
    updateCurrentEssay({
      outline: updatedOutline
    })
    
    setEditingIndex(-1)
    setEditingText('')
  }

  const cancelEdit = () => {
    setEditingIndex(-1)
    setEditingText('')
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <FileText className="w-8 h-8 text-primary" />
          <h1 className="text-5xl font-bold text-text">AI-Powered Outline Builder</h1>
        </div>
        <p className="text-base leading-7 text-text/60 max-w-2xl mx-auto">
          Generate a logical and comprehensive essay outline based on your topic. 
          Get a structured approach to organize your thoughts and arguments effectively.
        </p>
      </div>

      {/* Input Form */}
      <Card className="max-w-2xl mx-auto">
        <div className="space-y-4">
          <Input
            label="Essay Title (optional)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your essay title..."
          />
          
          <Input
            label="Essay Topic or Prompt *"
            variant="textarea"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter your essay topic or prompt here. Be as specific as possible for better results..."
            rows={4}
          />
          
          <Button
            onClick={generateOutline}
            loading={loading}
            className="w-full"
            disabled={!topic.trim() || !isConfigured}
          >
            {loading ? 'Generating Outline...' : 'Generate Outline'}
          </Button>
          
          {!isConfigured && (
            <p className="text-sm text-red-500 text-center">
              Configure your OpenAI API key in Settings to use AI features
            </p>
          )}
        </div>
      </Card>

      {/* Generated Outline */}
      {currentEssay.outline.length > 0 && (
        <Card className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-text">Essay Outline</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={addCustomPoint}
            >
              <Plus size={16} />
              Add Point
            </Button>
          </div>
          
          <div className="space-y-3">
            {currentEssay.outline.map((point, index) => (
              <div
                key={point.id}
                className={`
                  flex items-start gap-3 p-4 rounded-lg border transition-colors
                  ${point.level === 0 ? 'bg-accent/5 border-accent/20' : 'bg-bg border-border ml-6'}
                `}
              >
                <div className="flex-1">
                  {editingIndex === index ? (
                    <div className="space-y-3">
                      <Input
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        className="w-full"
                      />
                      <div className="flex gap-2">
                        <Button size="sm" onClick={saveEdit}>Save</Button>
                        <Button size="sm" variant="outline" onClick={cancelEdit}>Cancel</Button>
                      </div>
                    </div>
                  ) : (
                    <p className={`
                      ${point.level === 0 ? 'font-medium text-text' : 'text-text/80'}
                    `}>
                      {point.text}
                    </p>
                  )}
                </div>
                
                {editingIndex !== index && (
                  <div className="flex gap-1">
                    <button
                      onClick={() => startEditing(index, point.text)}
                      className="p-2 hover:bg-bg rounded-md transition-colors"
                    >
                      <Edit3 size={16} className="text-text/60" />
                    </button>
                    <button
                      onClick={() => deletePoint(point.id)}
                      className="p-2 hover:bg-red-50 rounded-md transition-colors"
                    >
                      <Trash2 size={16} className="text-red-500" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

export default OutlineBuilder