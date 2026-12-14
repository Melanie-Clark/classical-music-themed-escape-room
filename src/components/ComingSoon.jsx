
import { Link, useParams } from 'react-router'
import rooms from '../data/rooms'
import './ComingSoon.css'

function ComingSoon() {
  const { roomId } = useParams()
  const room = rooms.find((item) => item.id === roomId)

  return (
    <main className="coming-soon-page">
      <div className="coming-soon-content">
        {room ? (
          <>
            <span className="coming-soon-label">COMING SOON</span>

            <h1>{room.title} is coming soon!</h1>

            <img
              className="coming-soon-image"
              src={room.image}
              alt={room.alt}
            />

            <p className="coming-soon-description">
              {room.description}
            </p>

            <p className="coming-soon-message">
              This room is currently under construction.
              Check back soon for an exciting musical adventure!
            </p>
          </>
        ) : (
          <>
            <span className="coming-soon-label">ROOM NOT FOUND</span>

            <h1>No such room exists</h1>

            <p className="coming-soon-message">
              Sorry, we couldn't find the room you're looking for.
            </p>
          </>
        )}

        <Link to="/rooms" className="back-to-rooms">
          ← Back to rooms
        </Link>
      </div>
    </main>
  )
}

export default ComingSoon
