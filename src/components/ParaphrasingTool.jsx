import React, { useState } from 'react'
import { Lightbulb, ArrowRight, Copy, RefreshCw } from 'lucide-react'
import { aiService } from '../services/aiService'

const ParaphrasingTool = () => {
  const [originalText, setOriginalText] = useState('')
  const [paraphrasedText, setParaphrasedText] = useState('')
  const [style, setStyle] = useState('academic')
  const [isParaphrasing, setIsParaphrasing] = useState(false)

  const handleParaphrase = async () => {
    if (!originalText.trim()) return
    
    setIsParaphrasing(true)
    try {
      const paraphrased = await aiService.paraphraseText(originalText, style)
      setParaphrasedText(paraphrased)
    } catch (error) {
      console.error('Error paraphrasing text:', error)
    } finally {
      setIsParaphrasing(false)
    }
  }

  const handleCopyResult = () => {
    navigator.clipboard.writeText(paraphrasedText)
  }

  const styles = [
    { value: 'academic', label: 'Academic', description: 'Formal, scholarly tone' },
    { value: 'casual', label: 'Casual', description: 'Conversational, accessible' },
    { value: 'concise', label: 'Concise', description: 'Brief and to the point' },
    { value: 'detailed', label: 'Detailed', description: 'Expanded with more context' },
  ]

  const originalWordCount = originalText.trim().split(/\s+/).filter(word => word.length > 0).length
  const paraphrasedWordCount = paraphrasedText.trim().split(/\s+/).filter(word => word.length > 0).length

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text">Paraphrasing & Conciseness Tool</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Style
            </label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="input w-full md:w-auto min-w-[200px]"
            >
              {styles.map(styleOption => (
                <option key={styleOption.value} value={styleOption.value}>
                  {styleOption.label} - {styleOption.description}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Original Text
              </label>
              <textarea
                value={originalText}
                onChange={(e) => setOriginalText(e.target.value)}
                placeholder="Enter the text you want to paraphrase..."
                className="textarea min-h-[200px]"
              />
              <div className="mt-2 text-sm text-text/60">
                {originalWordCount} words
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-text">
                  Paraphrased Text
                </label>
                {paraphrasedText && (
                  <button
                    onClick={handleCopyResult}
                    className="btn-secondary flex items-center space-x-1 text-sm"
                  >
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </button>
                )}
              </div>
              <div className="textarea min-h-[200px] bg-bg">
                {paraphrasedText ? (
                  <p className="text-text leading-relaxed">{paraphrasedText}</p>
                ) : (
                  <p className="text-text/50 italic">Paraphrased text will appear here...</p>
                )}
              </div>
              {paraphrasedText && (
                <div className="mt-2 text-sm text-text/60">
                  {paraphrasedWordCount} words
                  {originalWordCount > 0 && (
                    <span className="ml-2">
                      ({paraphrasedWordCount > originalWordCount ? '+' : ''}
                      {paraphrasedWordCount - originalWordCount} from original)
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleParaphrase}
              disabled={isParaphrasing || !originalText.trim()}
              className="btn-primary flex items-center space-x-2"
            >
              {isParaphrasing ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Lightbulb className="h-4 w-4" />
              )}
              <span>{isParaphrasing ? 'Paraphrasing...' : 'Paraphrase Text'}</span>
              {!isParaphrasing && <ArrowRight className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-md font-semibold text-text mb-3">Paraphrasing Benefits</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-text">Academic Integrity</h4>
            <ul className="space-y-2 text-sm text-text/70">
              <li className="flex items-start space-x-2">
                <span className="block w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Avoid plagiarism while using sources</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="block w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Express ideas in your own words</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="block w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Maintain original meaning</span>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-text">Writing Improvement</h4>
            <ul className="space-y-2 text-sm text-text/70">
              <li className="flex items-start space-x-2">
                <span className="block w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Enhance clarity and readability</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="block w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Improve sentence flow</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="block w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Adapt tone for different audiences</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ParaphrasingTool