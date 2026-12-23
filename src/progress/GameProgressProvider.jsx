import { useCallback, useEffect, useMemo, useState } from 'react'
import rooms from '../data/rooms'
import { isRoomUnlocked as isRoomUnlockedInCore } from './progress'
import { loadSolvedPuzzleIds, saveSolvedPuzzleIds } from './progressStorage'
import GameProgressContext from './useGameProgress'

function GameProgressProvider({ children }) {
  const [solvedPuzzleIds, setSolvedPuzzleIds] = useState(loadSolvedPuzzleIds)
  const [canSave, setCanSave] = useState(true)

  useEffect(() => {
    setCanSave(saveSolvedPuzzleIds(solvedPuzzleIds))
  }, [solvedPuzzleIds])

  const solve = useCallback((puzzleId) => {
    setSolvedPuzzleIds((current) =>
      current.includes(puzzleId) ? current : [...current, puzzleId],
    )
  }, [])

  const reset = useCallback(() => {
    setSolvedPuzzleIds([])
  }, [])

  const value = useMemo(() => {
    const isSolved = (puzzleId) => solvedPuzzleIds.includes(puzzleId)

    const isRoomUnlocked = (roomId) => {
      // Keep every room open in development so rooms can be built without
      // playing through the earlier ones first. Only this hook skips the locks;
      // the core rules and the production build still enforce them.
      if (import.meta.env.DEV) {
        return true
      }

      return isRoomUnlockedInCore(rooms, roomId, solvedPuzzleIds)
    }

    return { canSave, isRoomUnlocked, isSolved, solve, reset }
  }, [canSave, solvedPuzzleIds, solve, reset])

  return (
    <GameProgressContext.Provider value={value}>
      {children}
    </GameProgressContext.Provider>
  )
}

export default GameProgressProvider
