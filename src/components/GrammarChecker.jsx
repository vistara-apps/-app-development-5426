import React, { useState } from 'react'
import { CheckSquare, AlertCircle, RefreshCw, Upload } from 'lucide-react'
import { aiService } from '../services/aiService'

const GrammarChecker = () => {
  const [text, setText] = useState('')
  const [suggestions, setSuggestions] = useState('')
  const [isChecking, setIsChecking] = useState(false)

  const handleCheckGrammar = async () => {
    if (!text.trim()) return
    
    setIsChecking(true)
    try {
      const grammarSuggestions = await aiService.checkGrammar(text)
      setSuggestions(grammarSuggestions)
    } catch (error) {
      console.error('Error checking grammar:', error)
    } finally {
      setIsChecking(false)
    }
  }

  const wordCount = text.trim().split(/\s+/).filter(word => word.length > 0).length
  const charCount = text.length

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text">Advanced Grammar & Style Checker</h2>
          <button
            onClick={handleCheckGrammar}
            disabled={isChecking || !text.trim()}
            className="btn-primary flex items-center space-x-2"
          >
            {isChecking ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <CheckSquare className="h-4 w-4" />
            )}
            <span>{isChecking ? 'Checking...' : 'Check Grammar'}</span>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Text to Check
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste or type your text here to check for grammar, style, and clarity issues..."
              className="textarea min-h-[300px]"
            />
            <div className="flex justify-between items-center mt-2 text-sm text-text/60">
              <span>{wordCount} words • {charCount} characters</span>
              <div className="flex items-center space-x-4">
                <span className={wordCount > 500 ? 'text-amber-600' : ''}>
                  {wordCount > 500 ? 'Long text - may take longer to process' : 'Ready to check'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {suggestions && (
        <div className="card p-6 animate-fade-in">
          <div className="flex items-center space-x-2 mb-4">
            <AlertCircle className="h-5 w-5 text-accent" />
            <h3 className="text-md font-semibold text-text">Grammar & Style Suggestions</h3>
          </div>
          <div className="bg-bg rounded-md p-4">
            <div className="prose prose-sm max-w-none">
              <pre className="whitespace-pre-wrap text-text leading-relaxed font-sans">
                {suggestions}
              </pre>
            </div>
          </div>
        </div>
      )}

      <div className="card p-6">
        <h3 className="text-md font-semibold text-text mb-3">Grammar Check Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-text">Grammar & Mechanics</h4>
            <ul className="space-y-1 text-sm text-text/70">
              <li className="flex items-start space-x-2">
                <span className="block w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Subject-verb agreement</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="block w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Punctuation errors</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="block w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Spelling corrections</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="block w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Capitalization issues</span>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-text">Style & Clarity</h4>
            <ul className="space-y-1 text-sm text-text/70">
              <li className="flex items-start space-x-2">
                <span className="block w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Academic tone suggestions</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="block w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Sentence structure improvements</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="block w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Clarity enhancements</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="block w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Conciseness recommendations</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GrammarChecker