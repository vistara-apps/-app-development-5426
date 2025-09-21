import React, { useState } from 'react'
import { Settings as SettingsIcon, Key, Save, Eye, EyeOff } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Input from '../ui/Input'
import { useOpenAI } from '../../context/OpenAIContext'

const Settings = () => {
  const { apiKey, isConfigured, configureAPI } = useOpenAI()
  const [newApiKey, setNewApiKey] = useState(apiKey || '')
  const [showApiKey, setShowApiKey] = useState(false)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    if (!newApiKey.trim()) {
      alert('Please enter a valid API key')
      return
    }

    setSaving(true)
    try {
      configureAPI(newApiKey.trim())
      alert('API key saved successfully!')
    } catch (error) {
      alert('Failed to save API key')
    } finally {
      setSaving(false)
    }
  }

  const clearApiKey = () => {
    if (confirm('Are you sure you want to remove your API key? This will disable all AI features.')) {
      setNewApiKey('')
      localStorage.removeItem('openai_api_key')
      window.location.reload()
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <SettingsIcon className="w-8 h-8 text-primary" />
          <h1 className="text-5xl font-bold text-text">Settings</h1>
        </div>
        <p className="text-base leading-7 text-text/60 max-w-2xl mx-auto">
          Configure your API keys and preferences to unlock all AI-powered features.
        </p>
      </div>

      {/* API Configuration */}
      <Card className="max-w-2xl mx-auto">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Key className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold text-text">OpenRouter API Configuration</h2>
          </div>

          <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
            <h3 className="font-medium text-text mb-2">How to get your API key:</h3>
            <ol className="text-sm text-text/70 space-y-1">
              <li>1. Visit <a href="https://openrouter.ai" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">openrouter.ai</a></li>
              <li>2. Sign up for an account or log in</li>
              <li>3. Navigate to the API Keys section</li>
              <li>4. Create a new API key</li>
              <li>5. Copy and paste it below</li>
            </ol>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <Input
                label="OpenRouter API Key"
                type={showApiKey ? 'text' : 'password'}
                value={newApiKey}
                onChange={(e) => setNewApiKey(e.target.value)}
                placeholder="Enter your OpenRouter API key..."
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-3 top-9 text-text/50 hover:text-text"
              >
                {showApiKey ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleSave}
                loading={saving}
                disabled={!newApiKey.trim()}
                className="flex-1"
              >
                <Save size={16} />
                {saving ? 'Saving...' : 'Save API Key'}
              </Button>
              
              {isConfigured && (
                <Button
                  variant="destructive"
                  onClick={clearApiKey}
                >
                  Clear
                </Button>
              )}
            </div>

            {isConfigured && (
              <div className="flex items-center gap-2 text-green-600">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm">API key configured successfully</span>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Features Status */}
      <Card className="max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold text-text mb-4">Feature Status</h2>
        
        <div className="space-y-3">
          {[
            { name: 'AI-Powered Outline Builder', enabled: isConfigured },
            { name: 'Thematic Paragraph Generator', enabled: isConfigured },
            { name: 'Advanced Grammar & Style Checker', enabled: isConfigured },
            { name: 'Paraphrasing & Conciseness Tool', enabled: isConfigured },
          ].map((feature) => (
            <div key={feature.name} className="flex items-center justify-between p-3 bg-bg rounded-lg">
              <span className="text-text">{feature.name}</span>
              <div className={`
                px-3 py-1 rounded-full text-sm font-medium
                ${feature.enabled 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
                }
              `}>
                {feature.enabled ? 'Enabled' : 'Disabled'}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Usage Guidelines */}
      <Card className="max-w-2xl mx-auto bg-bg border-border">
        <h2 className="text-xl font-semibold text-text mb-4">Usage Guidelines</h2>
        
        <div className="space-y-4 text-sm text-text/70">
          <div>
            <h3 className="font-medium text-text mb-2">Privacy & Security</h3>
            <ul className="space-y-1">
              <li>• Your API key is stored locally in your browser</li>
              <li>• We don't store or transmit your API key to our servers</li>
              <li>• All API calls are made directly to OpenRouter</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-text mb-2">Cost Management</h3>
            <ul className="space-y-1">
              <li>• Monitor your usage on the OpenRouter dashboard</li>
              <li>• Set up billing alerts to avoid unexpected charges</li>
              <li>• Each AI generation consumes tokens from your account</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-text mb-2">Best Practices</h3>
            <ul className="space-y-1">
              <li>• Be specific in your prompts for better results</li>
              <li>• Review and edit AI-generated content</li>
              <li>• Use the tools as writing aids, not replacements</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Settings