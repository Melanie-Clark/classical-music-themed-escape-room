import { describe, it, expect } from 'vitest'
import rooms from './rooms'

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
})
