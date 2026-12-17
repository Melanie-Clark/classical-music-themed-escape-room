function toSolvedSet(solvedPuzzleIds) {
  return new Set(solvedPuzzleIds ?? [])
}

export function isRoomComplete(room, solvedPuzzleIds = []) {
  if (!room?.exit) {
    return false
  }

  return toSolvedSet(solvedPuzzleIds).has(room.exit)
}

export function getUnlockedRoomIds(rooms = [], solvedPuzzleIds = []) {
  if (rooms.length === 0) {
    return []
  }

  const solved = toSolvedSet(solvedPuzzleIds)
  const unlockedRoomIds = [rooms[0].id]

  for (let index = 1; index < rooms.length; index += 1) {
    if (!isRoomComplete(rooms[index - 1], solved)) {
      break
    }

    unlockedRoomIds.push(rooms[index].id)
  }

  return unlockedRoomIds
}

export function isRoomUnlocked(rooms = [], roomId, solvedPuzzleIds = []) {
  return getUnlockedRoomIds(rooms, solvedPuzzleIds).includes(roomId)
}
