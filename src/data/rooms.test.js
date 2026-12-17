import { describe, it, expect } from 'vitest'
import rooms from './rooms'

const practiceRoom = rooms.find((room) => room.id === 'practice-room')

describe('rooms', () => {
  it('should export an array of rooms', () => {
    expect(Array.isArray(rooms)).toBe(true)
  })

  it('should contain exactly 9 rooms', () => {
    expect(rooms).toHaveLength(9)
  })

  it('should have all required properties for each room', () => {
    rooms.forEach((room) => {
      expect(room).toHaveProperty('id')
      expect(room).toHaveProperty('title')
      expect(room).toHaveProperty('description')
      expect(room).toHaveProperty('image')
      expect(room).toHaveProperty('cardImage')
      expect(room).toHaveProperty('puzzles')
      expect(Array.isArray(room.puzzles)).toBe(true)
      expect(room).toHaveProperty('hintSteps')
      expect(Array.isArray(room.hintSteps)).toBe(true)
    })
  })

  it('should have unique room IDs', () => {
    const ids = rooms.map((room) => room.id)

    expect(new Set(ids).size).toBe(rooms.length)
  })

  it('should have non-empty IDs, titles and descriptions', () => {
    rooms.forEach((room) => {
      expect(room.id).toBeTruthy()
      expect(room.title).toBeTruthy()
      expect(room.description).toBeTruthy()
    })
  })

  it('should have valid image references', () => {
    rooms.forEach((room) => {
      expect(room.image).toBeTruthy()
      expect(room.cardImage).toBeTruthy()
    })
  })

  it('should contain the expected room IDs', () => {
    const expectedIds = [
      'practice-room',
      'music-library',
      'composers-study',
      'baroque-room',
      'mozart-room',
      'opera-stage',
      'string-workshop',
      'woodwind-workshop',
      'concert-hall',
    ]

    expect(rooms.map((room) => room.id)).toEqual(expectedIds)
  })

  it('should have titles starting with "The"', () => {
    rooms.forEach((room) => {
      expect(room.title).toMatch(/^The /)
    })
  })

  it('should list every Practice Room puzzle', () => {
    expect(practiceRoom.puzzles).toEqual([
      'key-signature',
      'piano-scales',
      'violin-strings',
      'armchair',
      'puzzle-board',
      'practice-room-door',
    ])
  })

  it('should make the exit door the Practice Room exit', () => {
    expect(practiceRoom.exit).toBe('practice-room-door')
  })

  it('should only give a room an exit that is one of its puzzles', () => {
    rooms.forEach((room) => {
      if (room.exit !== undefined) {
        expect(room.puzzles).toContain(room.exit)
      }
    })
  })

  it('should not repeat a puzzle ID across the game', () => {
    const puzzleIds = rooms.flatMap((room) => room.puzzles)

    expect(new Set(puzzleIds).size).toBe(puzzleIds.length)
  })

  it('should order the Practice Room hint steps along its path', () => {
    expect(practiceRoom.hintSteps.map((step) => step.puzzleId)).toEqual([
      'key-signature',
      'piano-scales',
      'violin-strings',
      'armchair',
      'puzzle-board',
      'practice-room-door',
    ])
  })

  it('should only use a room’s own puzzle IDs in its hint steps', () => {
    rooms.forEach((room) => {
      room.hintSteps.forEach((step) => {
        expect(room.puzzles).toContain(step.puzzleId)
      })
    })
  })

  it('should give every hint step exactly two non-empty hints', () => {
    rooms.forEach((room) => {
      room.hintSteps.forEach((step) => {
        expect(step.hints).toHaveLength(2)

        step.hints.forEach((hint) => {
          expect(typeof hint).toBe('string')
          expect(hint.trim()).not.toBe('')
        })
      })
    })
  })
})
