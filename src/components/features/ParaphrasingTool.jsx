import React, { useState } from 'react'
import { RefreshCw, Copy, ArrowRight } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Input from '../ui/Input'
import { useOpenAI } from '../../context/OpenAIContext'

const ParaphrasingTool = () => {
  const { generateCompletion, isConfigured } = useOpenAI()
  const [originalText, setOriginalText] = useState('')
  const [paraphrasedText, setParaphrasedText] = useState('')
  const [paraphrasingStyle, setParaphrasingStyle] = useState('academic')
  const [loading, setLoading] = useState(false)

  const paraphraseText = async () => {
    if (!originalText.trim()) {
      alert('Please provide text to paraphrase')
      return
    }

    if (!isConfigured) {
      alert('Please configure your OpenAI API key in Settings first')
      return
    }

    setLoading(true)
    try {
      const styleInstructions = {
        academic: 'formal academic tone with sophisticated vocabulary',
        concise: 'more concise and direct while maintaining clarity',
        clear: 'simpler and clearer language for better readability',
        formal: 'formal and professional tone'
      }

      const messages = [
        {
          role: 'system',
          content: 'You are an expert writing assistant specializing in paraphrasing. Help users rephrase their text to avoid plagiarism while maintaining the original meaning and improving clarity.'
        },
        {
          role: 'user',
          content: `Please paraphrase the following text with a ${styleInstructions[paraphrasingStyle]}:

          Original text: "${originalText}"
          
          Requirements:
          - Maintain the original meaning and key points
          - Use different sentence structures and vocabulary
          - Ensure the paraphrase is completely original
          - Keep the same approximate length
          - Use ${styleInstructions[paraphrasingStyle]}
          
          Provide only the paraphrased text without additional commentary.`
        }
      ]

      const response = await generateCompletion(messages, 800)
      setParaphrasedText(response.trim())
    } catch (error) {
      console.error('Error paraphrasing text:', error)
      alert('Failed to paraphrase text. Please check your API key and try again.')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert('Text copied to clipboard!')
  }

  const swapTexts = () => {
    setOriginalText(paraphrasedText)
    setParaphrasedText('')
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <RefreshCw className="w-8 h-8 text-primary" />
          <h1 className="text-5xl font-bold text-text">Paraphrasing & Conciseness Tool</h1>
        </div>
        <p className="text-base leading-7 text-text/60 max-w-2xl mx-auto">
          Rephrase sentences and paragraphs to avoid plagiarism, improve clarity, 
          and enhance the conciseness of your writing while maintaining original meaning.
        </p>
      </div>

      {/* Controls */}
      <Card className="max-w-2xl mx-auto">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Paraphrasing Style
            </label>
            <select
              value={paraphrasingStyle}
              onChange={(e) => setParaphrasingStyle(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="academic">Academic & Sophisticated</option>
              <option value="concise">Concise & Direct</option>
              <option value="clear">Clear & Simple</option>
              <option value="formal">Formal & Professional</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Input/Output */}
      <div className="max-w-4xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Original Text */}
          <Card>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-text">Original Text</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(originalText)}
                  disabled={!originalText}
                >
                  <Copy size={16} />
                  Copy
                </Button>
              </div>
              
              <Input
                variant="textarea"
                value={originalText}
                onChange={(e) => setOriginalText(e.target.value)}
                placeholder="Enter the text you want to paraphrase..."
                rows={8}
              />
              
              <Button
                onClick={paraphraseText}
                loading={loading}
                className="w-full"
                disabled={!originalText.trim() || !isConfigured}
              >
                {loading ? 'Paraphrasing...' : 'Paraphrase Text'}
              </Button>
              
              {!isConfigured && (
                <p className="text-sm text-red-500 text-center">
                  Configure your OpenAI API key in Settings to use AI features
                </p>
              )}
            </div>
          </Card>

          {/* Arrow */}
          <div className="hidden lg:flex items-center justify-center">
            <ArrowRight className="w-8 h-8 text-primary" />
          </div>

          {/* Paraphrased Text */}
          <Card>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-text">Paraphrased Text</h3>
                <div className="flex gap-2">
                  {paraphrasedText && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={swapTexts}
                      >
                        <RefreshCw size={16} />
                        Use as Input
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(paraphrasedText)}
                      >
                        <Copy size={16} />
                        Copy
                      </Button>
                    </>
                  )}
                </div>
              </div>
              
              <div className="min-h-[200px] p-4 bg-bg rounded-lg border border-border">
                {paraphrasedText ? (
                  <p className="text-base leading-7 text-text whitespace-pre-wrap">
                    {paraphrasedText}
                  </p>
                ) : (
                  <p className="text-text/50 italic">
                    Paraphrased text will appear here...
                  </p>
                )}
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Comparison Stats */}
      {originalText && paraphrasedText && (
        <Card className="max-w-4xl mx-auto">
          <h3 className="text-lg font-medium text-text mb-4">Text Comparison</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">{originalText.split(' ').length}</div>
              <div className="text-sm text-text/60">Original Words</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-accent">{paraphrasedText.split(' ').length}</div>
              <div className="text-sm text-text/60">Paraphrased Words</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-text">{originalText.length}</div>
              <div className="text-sm text-text/60">Original Characters</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-text">{paraphrasedText.length}</div>
              <div className="text-sm text-text/60">Paraphrased Characters</div>
            </div>
          </div>
        </Card>
      )}

      {/* Tips */}
      <Card className="max-w-4xl mx-auto bg-accent/5 border-accent/20">
        <h3 className="text-lg font-medium text-text mb-4">Paraphrasing Tips</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-text/70">
          <div>
            <h4 className="font-medium text-text mb-2">Best Practices</h4>
            <ul className="space-y-1">
              <li>• Change sentence structure</li>
              <li>• Use synonyms appropriately</li>
              <li>• Maintain original meaning</li>
              <li>• Check for clarity</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-text mb-2">Avoid Plagiarism</h4>
            <ul className="space-y-1">
              <li>• Don't just replace words</li>
              <li>• Restructure completely</li>
              <li>• Always cite sources</li>
              <li>• Use multiple paraphrasing techniques</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ParaphrasingTool