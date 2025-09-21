import React, { createContext, useContext, useState, useEffect } from 'react'

const EssayContext = createContext()

export const useEssay = () => {
  const context = useContext(EssayContext)
  if (!context) {
    throw new Error('useEssay must be used within an EssayProvider')
  }
  return context
}

export const EssayProvider = ({ children }) => {
  const [currentEssay, setCurrentEssay] = useState({
    id: null,
    title: '',
    topic: '',
    outline: [],
    content: '',
    createdAt: null,
    updatedAt: null,
  })

  const [essays, setEssays] = useState(() => {
    const saved = localStorage.getItem('essays')
    return saved ? JSON.parse(saved) : []
  })

  // Save essays to localStorage whenever essays change
  useEffect(() => {
    localStorage.setItem('essays', JSON.stringify(essays))
  }, [essays])

  const createNewEssay = (title, topic) => {
    const newEssay = {
      id: Date.now().toString(),
      title: title || 'Untitled Essay',
      topic: topic || '',
      outline: [],
      content: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    setCurrentEssay(newEssay)
    setEssays(prev => [newEssay, ...prev])
    return newEssay
  }

  const updateCurrentEssay = (updates) => {
    const updatedEssay = {
      ...currentEssay,
      ...updates,
      updatedAt: new Date().toISOString(),
    }

    setCurrentEssay(updatedEssay)
    
    setEssays(prev => 
      prev.map(essay => 
        essay.id === updatedEssay.id ? updatedEssay : essay
      )
    )
  }

  const loadEssay = (essayId) => {
    const essay = essays.find(e => e.id === essayId)
    if (essay) {
      setCurrentEssay(essay)
    }
  }

  const deleteEssay = (essayId) => {
    setEssays(prev => prev.filter(essay => essay.id !== essayId))
    if (currentEssay.id === essayId) {
      setCurrentEssay({
        id: null,
        title: '',
        topic: '',
        outline: [],
        content: '',
        createdAt: null,
        updatedAt: null,
      })
    }
  }

  return (
    <EssayContext.Provider value={{
      currentEssay,
      essays,
      createNewEssay,
      updateCurrentEssay,
      loadEssay,
      deleteEssay,
    }}>
      {children}
    </EssayContext.Provider>
  )
}