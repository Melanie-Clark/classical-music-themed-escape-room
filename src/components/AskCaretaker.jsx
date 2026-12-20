import { useState } from 'react'
import PuzzleModal from './PuzzleModal'
import { nextHint } from '../progress/hints'
import styles from './AskCaretaker.module.css'

function AskCaretaker({ hintSteps = [], isSolved }) {
  const [hintsShown, setHintsShown] = useState({})
  const [currentHint, setCurrentHint] = useState(null)

  if (hintSteps.length === 0) {
    return null
  }

  const handleAsk = () => {
    const result = nextHint(hintSteps, isSolved, hintsShown)

    if (result.puzzleId !== null) {
      setHintsShown((shown) => ({
        ...shown,
        [result.puzzleId]: result.hintIndex + 1,
      }))
    }

    setCurrentHint(result.hint)
  }

  return (
    <>
      <button type="button" className={styles.askButton} onClick={handleAsk}>
        Ask the caretaker
      </button>

      <PuzzleModal
        label="Caretaker"
        open={currentHint !== null}
        onClose={() => setCurrentHint(null)}
        closeLabel="Close hint"
        size="small"
      >
        <p className={styles.hint}>
          {currentHint?.replace(/^Caretaker:\s*/, '')}
        </p>
      </PuzzleModal>
    </>
  )
}

export default AskCaretaker
