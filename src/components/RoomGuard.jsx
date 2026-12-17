import { Navigate, useParams } from 'react-router'
import rooms from '../data/rooms'
import { useGameProgress } from '../progress/useGameProgress'

function RoomGuard({ roomId, children }) {
  const params = useParams()
  const room = rooms.find((item) => item.id === (roomId ?? params.roomId))
  const { isRoomUnlocked } = useGameProgress()

  if (room && !isRoomUnlocked(room.id)) {
    return <Navigate to="/rooms" replace />
  }

  // Unknown IDs fall through so ComingSoon can show its "Room not found" state.
  return children
}

export default RoomGuard
