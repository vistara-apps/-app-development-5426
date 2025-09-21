import React, { createContext, useContext, useState } from 'react'
import OpenAI from 'openai'

const OpenAIContext = createContext()

export const useOpenAI = () => {
  const context = useContext(OpenAIContext)
  if (!context) {
    throw new Error('useOpenAI must be used within an OpenAIProvider')
  }
  return context
}

export const OpenAIProvider = ({ children }) => {
  const [apiKey, setApiKey] = useState(localStorage.getItem('openai_api_key') || '')
  const [isConfigured, setIsConfigured] = useState(!!localStorage.getItem('openai_api_key'))

  const openai = apiKey ? new OpenAI({
    apiKey: apiKey,
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  }) : null

  const configureAPI = (key) => {
    setApiKey(key)
    setIsConfigured(true)
    localStorage.setItem('openai_api_key', key)
  }

  const generateCompletion = async (messages, maxTokens = 1000) => {
    if (!openai) {
      throw new Error('OpenAI API not configured')
    }

    try {
      const completion = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: messages,
        max_tokens: maxTokens,
        temperature: 0.7,
      })

      return completion.choices[0].message.content
    } catch (error) {
      console.error('OpenAI API Error:', error)
      throw new Error('Failed to generate AI response. Please check your API key and try again.')
    }
  }

  return (
    <OpenAIContext.Provider value={{
      apiKey,
      isConfigured,
      configureAPI,
      generateCompletion,
    }}>
      {children}
    </OpenAIContext.Provider>
  )
}