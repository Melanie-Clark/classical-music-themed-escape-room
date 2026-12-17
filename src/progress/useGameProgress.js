import { createContext, useContext } from 'react'

const GameProgressContext = createContext(null)

export function useGameProgress() {
  const progress = useContext(GameProgressContext)

  if (!progress) {
    throw new Error(
      'useGameProgress must be used inside a GameProgressProvider',
    )
  }

  return progress
}

export default GameProgressContext
