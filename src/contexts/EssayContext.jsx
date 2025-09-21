import React, { createContext, useContext, useState } from 'react'

const EssayContext = createContext()

export const useEssay = () => {
  const context = useContext(EssayContext)
  if (!context) {
    throw new Error('useEssay must be used within an EssayProvider')
  }
  return context
}

export const EssayProvider = ({ children }) => {
  const [essays, setEssays] = useState([
    {
      essayId: '1',
      userId: '1',
      title: 'Sample Essay',
      topic: 'The Impact of AI on Education',
      outline: [],
      draftContent: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ])
  
  const [currentEssay, setCurrentEssay] = useState(null)

  const createEssay = (title, topic) => {
    const newEssay = {
      essayId: Date.now().toString(),
      userId: '1',
      title,
      topic,
      outline: [],
      draftContent: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    setEssays(prev => [...prev, newEssay])
    setCurrentEssay(newEssay)
    return newEssay
  }

  const updateEssay = (essayId, updates) => {
    setEssays(prev => prev.map(essay => 
      essay.essayId === essayId 
        ? { ...essay, ...updates, updatedAt: new Date().toISOString() }
        : essay
    ))
    
    if (currentEssay?.essayId === essayId) {
      setCurrentEssay(prev => ({ ...prev, ...updates, updatedAt: new Date().toISOString() }))
    }
  }

  const deleteEssay = (essayId) => {
    setEssays(prev => prev.filter(essay => essay.essayId !== essayId))
    if (currentEssay?.essayId === essayId) {
      setCurrentEssay(null)
    }
  }

  return (
    <EssayContext.Provider value={{
      essays,
      currentEssay,
      setCurrentEssay,
      createEssay,
      updateEssay,
      deleteEssay
    }}>
      {children}
    </EssayContext.Provider>
  )
}