import { describe, it, expect } from 'vitest'
import rooms from '../data/rooms'
import { ALL_SOLVED_HINT, nextHint } from './hints'

const hintSteps = [
  { puzzleId: 'sheet-music', hints: ['Sheet nudge', 'Sheet strong'] },
  { puzzleId: 'piano', hints: ['Piano nudge', 'Piano strong'] },
  { puzzleId: 'door', hints: ['Door nudge', 'Door strong'] },
]

const neverSolved = () => false

function solved(...puzzleIds) {
  return (puzzleId) => puzzleIds.includes(puzzleId)
}

const allSolvedResult = {
  stepIndex: -1,
  puzzleId: null,
  hintIndex: -1,
  hint: ALL_SOLVED_HINT,
}

describe('nextHint', () => {
  it('starts with the first hint for the first unsolved step', () => {
    expect(nextHint(hintSteps, neverSolved, {})).toEqual({
      stepIndex: 0,
      puzzleId: 'sheet-music',
      hintIndex: 0,
      hint: 'Sheet nudge',
    })
  })

  it('falls back to the first hint when hintsShown or a step count is missing', () => {
    expect(nextHint(hintSteps, neverSolved).hint).toBe('Sheet nudge')
    expect(nextHint(hintSteps, neverSolved, {}).hint).toBe('Sheet nudge')
    expect(nextHint(hintSteps, neverSolved, { piano: 1 }).hint).toBe(
      'Sheet nudge',
    )
  })

  it('gives the second hint after the first has been shown', () => {
    expect(
      nextHint(hintSteps, neverSolved, { 'sheet-music': 1 }),
    ).toMatchObject({
      stepIndex: 0,
      puzzleId: 'sheet-music',
      hintIndex: 1,
      hint: 'Sheet strong',
    })
  })

  it('repeats the second hint when asked again after it', () => {
    expect(
      nextHint(hintSteps, neverSolved, { 'sheet-music': 2 }),
    ).toMatchObject({ hintIndex: 1, hint: 'Sheet strong' })
    expect(
      nextHint(hintSteps, neverSolved, { 'sheet-music': 10 }),
    ).toMatchObject({ hintIndex: 1, hint: 'Sheet strong' })
  })

  it('treats negative or non-integer counts as no hints shown', () => {
    expect(
      nextHint(hintSteps, neverSolved, { 'sheet-music': -1 }).hintIndex,
    ).toBe(0)
    expect(
      nextHint(hintSteps, neverSolved, { 'sheet-music': 1.5 }).hintIndex,
    ).toBe(0)
  })

  it('moves to the next step when the current one is solved', () => {
    expect(
      nextHint(hintSteps, solved('sheet-music'), { 'sheet-music': 2 }),
    ).toEqual({
      stepIndex: 1,
      puzzleId: 'piano',
      hintIndex: 0,
      hint: 'Piano nudge',
    })
  })

  it('keeps each step count separate', () => {
    expect(
      nextHint(hintSteps, solved('sheet-music'), { piano: 1 }),
    ).toMatchObject({
      stepIndex: 1,
      puzzleId: 'piano',
      hintIndex: 1,
      hint: 'Piano strong',
    })
  })

  it('returns the earliest unsolved step even when later steps are solved', () => {
    expect(nextHint(hintSteps, solved('piano', 'door'), {})).toMatchObject({
      stepIndex: 0,
      puzzleId: 'sheet-music',
      hintIndex: 0,
    })
    expect(
      nextHint(hintSteps, solved('sheet-music', 'door'), {}),
    ).toMatchObject({
      stepIndex: 1,
      puzzleId: 'piano',
      hintIndex: 0,
    })
  })

  it('returns the all-solved message when every step is solved', () => {
    const result = nextHint(hintSteps, solved('sheet-music', 'piano', 'door'), {
      door: 2,
    })

    expect(result).toEqual(allSolvedResult)
    expect(result.hint).toBe("Caretaker: You're nearly out. Go, go, go!")
  })

  it('returns the all-solved message when there are no hint steps', () => {
    expect(nextHint([], neverSolved, {})).toEqual(allSolvedResult)
  })

  it('does not change the hint steps or counts it is given', () => {
    const steps = structuredClone(hintSteps)
    const hintsShown = { 'sheet-music': 1 }

    const result = nextHint(steps, neverSolved, hintsShown)

    expect(result.hint).toBe('Sheet strong')
    expect(steps).toEqual(hintSteps)
    expect(hintsShown).toEqual({ 'sheet-music': 1 })
  })
})

describe('Practice Room hints', () => {
  const practiceRoom = rooms.find((room) => room.id === 'practice-room')

  it('walks through both hints for every step in path order', () => {
    const solvedPuzzleIds = new Set()
    const hintsShown = {}
    const shownHints = []

    for (const step of practiceRoom.hintSteps) {
      for (let press = 0; press < 2; press += 1) {
        const result = nextHint(
          practiceRoom.hintSteps,
          (puzzleId) => solvedPuzzleIds.has(puzzleId),
          hintsShown,
        )

        expect(result.puzzleId).toBe(step.puzzleId)
        expect(result.hintIndex).toBe(press)

        shownHints.push(result.hint)
        hintsShown[result.puzzleId] = result.hintIndex + 1
      }

      solvedPuzzleIds.add(step.puzzleId)
    }

    expect(shownHints).toEqual(
      practiceRoom.hintSteps.flatMap((step) => step.hints),
    )
    expect(
      nextHint(
        practiceRoom.hintSteps,
        (puzzleId) => solvedPuzzleIds.has(puzzleId),
        hintsShown,
      ),
    ).toEqual(allSolvedResult)
  })
})
