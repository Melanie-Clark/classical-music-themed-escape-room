export const ALL_SOLVED_HINT = "Caretaker: You're nearly out. Go, go, go!"

// hintsShown maps each puzzle ID to how many hints have been shown for its step.
export function nextHint(hintSteps, isSolved, hintsShown = {}) {
  const stepIndex = hintSteps.findIndex((step) => !isSolved(step.puzzleId))

  if (stepIndex === -1) {
    return {
      stepIndex: -1,
      puzzleId: null,
      hintIndex: -1,
      hint: ALL_SOLVED_HINT,
    }
  }

  const step = hintSteps[stepIndex]
  const rawShown = hintsShown?.[step.puzzleId] ?? 0
  const shown = Number.isInteger(rawShown) && rawShown > 0 ? rawShown : 0
  const hintIndex = Math.min(shown, step.hints.length - 1)

  return {
    stepIndex,
    puzzleId: step.puzzleId,
    hintIndex,
    hint: step.hints[hintIndex],
  }
}
