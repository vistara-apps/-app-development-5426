import React, { useState } from 'react'
import { CheckCircle, AlertCircle, Edit3 } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Input from '../ui/Input'
import { useEssay } from '../../context/EssayContext'
import { useOpenAI } from '../../context/OpenAIContext'

const GrammarChecker = () => {
  const { currentEssay, updateCurrentEssay } = useEssay()
  const { generateCompletion, isConfigured } = useOpenAI()
  const [textToCheck, setTextToCheck] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(false)

  const checkGrammar = async () => {
    const text = textToCheck || currentEssay.content
    
    if (!text.trim()) {
      alert('Please provide text to check')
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
          content: 'You are an expert grammar and style checker for academic writing. Identify errors and provide specific suggestions for improvement. Focus on grammar, punctuation, sentence structure, clarity, and academic tone.'
        },
        {
          role: 'user',
          content: `Please check the following text for grammar, style, and academic tone issues. Provide specific suggestions for improvement:

          "${text}"
          
          Please format your response as a numbered list of issues and suggestions, focusing on:
          1. Grammar and punctuation errors
          2. Awkward phrasing or unclear sentences
          3. Academic tone improvements
          4. Sentence structure optimization
          5. Word choice enhancements
          
          For each issue, explain the problem and provide a specific suggestion for improvement.`
        }
      ]

      const response = await generateCompletion(messages, 1000)
      
      // Parse suggestions
      const lines = response.split('\n').filter(line => line.trim())
      const parsedSuggestions = lines.map((line, index) => ({
        id: index,
        text: line.trim().replace(/^\d+\.\s*/, ''),
        type: line.toLowerCase().includes('grammar') ? 'grammar' : 
              line.toLowerCase().includes('style') ? 'style' : 'clarity'
      }))

      setSuggestions(parsedSuggestions)
    } catch (error) {
      console.error('Error checking grammar:', error)
      alert('Failed to check grammar. Please check your API key and try again.')
    } finally {
      setLoading(false)
    }
  }

  const useEssayContent = () => {
    setTextToCheck(currentEssay.content || '')
  }

  const getSuggestionIcon = (type) => {
    switch (type) {
      case 'grammar':
        return <AlertCircle className="w-5 h-5 text-red-500" />
      case 'style':
        return <Edit3 className="w-5 h-5 text-yellow-500" />
      default:
        return <CheckCircle className="w-5 h-5 text-blue-500" />
    }
  }

  const getSuggestionColor = (type) => {
    switch (type) {
      case 'grammar':
        return 'border-red-200 bg-red-50'
      case 'style':
        return 'border-yellow-200 bg-yellow-50'
      default:
        return 'border-blue-200 bg-blue-50'
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <CheckCircle className="w-8 h-8 text-primary" />
          <h1 className="text-5xl font-bold text-text">Advanced Grammar & Style Checker</h1>
        </div>
        <p className="text-base leading-7 text-text/60 max-w-2xl mx-auto">
          Identify and fix complex grammatical errors, improve awkward phrasing, 
          and maintain an appropriate academic tone in your writing.
        </p>
      </div>

      {/* Input Form */}
      <Card className="max-w-2xl mx-auto">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-text">Text to Check</h3>
            {currentEssay.content && (
              <Button
                variant="outline"
                size="sm"
                onClick={useEssayContent}
              >
                Use Essay Content
              </Button>
            )}
          </div>
          
          <Input
            variant="textarea"
            value={textToCheck}
            onChange={(e) => setTextToCheck(e.target.value)}
            placeholder="Paste your text here to check for grammar, style, and tone issues..."
            rows={8}
          />
          
          <Button
            onClick={checkGrammar}
            loading={loading}
            className="w-full"
            disabled={!textToCheck.trim() && !currentEssay.content}
          >
            {loading ? 'Checking Text...' : 'Check Grammar & Style'}
          </Button>
          
          {!isConfigured && (
            <p className="text-sm text-red-500 text-center">
              Configure your OpenAI API key in Settings to use AI features
            </p>
          )}
        </div>
      </Card>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <Card className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-text mb-6">Grammar & Style Suggestions</h2>
          
          <div className="space-y-4">
            {suggestions.map((suggestion) => (
              <div
                key={suggestion.id}
                className={`
                  flex items-start gap-3 p-4 rounded-lg border
                  ${getSuggestionColor(suggestion.type)}
                `}
              >
                {getSuggestionIcon(suggestion.type)}
                <div className="flex-1">
                  <p className="text-text">{suggestion.text}</p>
                </div>
              </div>
            ))}
          </div>
          
          {suggestions.length === 0 && (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text mb-2">Great job!</h3>
              <p className="text-text/60">No major issues found in your text.</p>
            </div>
          )}
        </Card>
      )}

      {/* Tips */}
      <Card className="max-w-4xl mx-auto bg-accent/5 border-accent/20">
        <h3 className="text-lg font-medium text-text mb-4">Writing Tips</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-text/70">
          <div>
            <h4 className="font-medium text-text mb-2">Grammar Best Practices</h4>
            <ul className="space-y-1">
              <li>• Use active voice when possible</li>
              <li>• Avoid run-on sentences</li>
              <li>• Check subject-verb agreement</li>
              <li>• Use parallel structure in lists</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-text mb-2">Academic Style</h4>
            <ul className="space-y-1">
              <li>• Maintain formal tone</li>
              <li>• Use precise vocabulary</li>
              <li>• Avoid contractions</li>
              <li>• Support claims with evidence</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default GrammarChecker