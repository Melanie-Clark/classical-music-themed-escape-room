import { describe, it, expect } from 'vitest'
import rooms from '../data/rooms'
import { getUnlockedRoomIds, isRoomComplete, isRoomUnlocked } from './progress'

const testRooms = [
  { id: 'first', puzzles: ['first-clue', 'first-exit'], exit: 'first-exit' },
  {
    id: 'second',
    puzzles: ['second-clue', 'second-exit'],
    exit: 'second-exit',
  },
  { id: 'third', puzzles: ['third-clue', 'third-exit'], exit: 'third-exit' },
]

const practiceRoom = rooms.find((room) => room.id === 'practice-room')
const musicLibrary = rooms.find((room) => room.id === 'music-library')

describe('isRoomComplete', () => {
  it('is false when no puzzle has been solved', () => {
    expect(isRoomComplete(testRooms[0], [])).toBe(false)
  })

  it('is false when only puzzles other than the exit are solved', () => {
    expect(isRoomComplete(testRooms[0], ['first-clue'])).toBe(false)
  })

  it('is true when the exit puzzle is solved, even if other puzzles are not', () => {
    expect(isRoomComplete(testRooms[0], ['first-exit'])).toBe(true)
  })

  it('is false for a room without an exit puzzle', () => {
    expect(isRoomComplete({ id: 'empty', puzzles: [] }, [])).toBe(false)
  })

  it('is false for a missing room', () => {
    expect(isRoomComplete(undefined, ['first-exit'])).toBe(false)
  })

  it('ignores unknown solved puzzle IDs', () => {
    expect(isRoomComplete(testRooms[0], ['not-a-puzzle'])).toBe(false)
  })

  it('works with a solved set as well as an array', () => {
    expect(isRoomComplete(testRooms[0], new Set(['first-exit']))).toBe(true)
  })
})

describe('getUnlockedRoomIds', () => {
  it('returns no rooms when the room list is empty', () => {
    expect(getUnlockedRoomIds([], [])).toEqual([])
  })

  it('always unlocks the first room', () => {
    expect(getUnlockedRoomIds(testRooms, [])).toEqual(['first'])
    expect(getUnlockedRoomIds(testRooms)).toEqual(['first'])
  })

  it('keeps the second room locked until the first exit is solved', () => {
    expect(getUnlockedRoomIds(testRooms, ['first-clue'])).toEqual(['first'])
  })

  it('unlocks the next room when the exit is solved, even if other puzzles are not', () => {
    expect(getUnlockedRoomIds(testRooms, ['first-exit'])).toEqual([
      'first',
      'second',
    ])
  })

  it('unlocks several rooms in order when each earlier exit is solved', () => {
    expect(
      getUnlockedRoomIds(testRooms, ['second-exit', 'first-exit']),
    ).toEqual(['first', 'second', 'third'])
  })

  it('does not skip a room whose exit is not solved', () => {
    expect(
      getUnlockedRoomIds(testRooms, ['second-exit', 'third-exit']),
    ).toEqual(['first'])
  })

  it('stops unlocking when it reaches a room without an exit', () => {
    expect(getUnlockedRoomIds(rooms, ['practice-room-door'])).toEqual([
      'practice-room',
      'music-library',
    ])
  })

  it('ignores unknown solved puzzle IDs', () => {
    expect(getUnlockedRoomIds(testRooms, ['unknown', 'another'])).toEqual([
      'first',
    ])
  })

  it('does not change the solved puzzle IDs it is given', () => {
    const solvedPuzzleIds = ['first-exit']

    getUnlockedRoomIds(testRooms, solvedPuzzleIds)

    expect(solvedPuzzleIds).toEqual(['first-exit'])
  })
})

describe('isRoomUnlocked', () => {
  it('returns true for the first room and false for the second at the start', () => {
    expect(isRoomUnlocked(testRooms, 'first', [])).toBe(true)
    expect(isRoomUnlocked(testRooms, 'second', [])).toBe(false)
  })

  it('unlocks the second room once the first exit is solved', () => {
    expect(isRoomUnlocked(testRooms, 'second', ['first-exit'])).toBe(true)
  })

  it('returns false for an unknown room ID', () => {
    expect(
      isRoomUnlocked(testRooms, 'not-a-room', [
        'first-exit',
        'second-exit',
        'third-exit',
      ]),
    ).toBe(false)
  })

  it('returns false for any room ID when the room list is empty', () => {
    expect(isRoomUnlocked([], 'first', [])).toBe(false)
  })
})

describe('real room data', () => {
  it('starts with only the Practice Room unlocked', () => {
    expect(getUnlockedRoomIds(rooms, [])).toEqual(['practice-room'])
    expect(isRoomUnlocked(rooms, 'practice-room', [])).toBe(true)
    expect(isRoomUnlocked(rooms, 'music-library', [])).toBe(false)
  })

  it('does not complete the Practice Room when other puzzles are solved', () => {
    expect(isRoomComplete(practiceRoom, ['key-signature'])).toBe(false)
  })

  it('completes the Practice Room and unlocks the Music Library when the door is solved', () => {
    expect(isRoomComplete(practiceRoom, ['practice-room-door'])).toBe(true)
    expect(isRoomUnlocked(rooms, 'music-library', ['practice-room-door'])).toBe(
      true,
    )
  })

  it('never completes a room that has no exit yet', () => {
    expect(isRoomComplete(musicLibrary, [])).toBe(false)
    expect(isRoomComplete(musicLibrary, ['unknown-puzzle'])).toBe(false)
  })
})
