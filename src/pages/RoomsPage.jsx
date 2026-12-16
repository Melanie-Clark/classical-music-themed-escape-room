import { Link } from 'react-router'
import './RoomsPage.css'
import rooms from '../data/rooms.js'

function RoomsPage() {
  return (
    <main className="rooms-grid-container">
      <h1>Select a Room</h1>
      <div className="rooms-grid">
        {rooms.map((room) => (
          <Link
            to={`/rooms/${room.id}`}
            className="room-card"
            key={room.id}
            aria-label={`Enter ${room.title}`}
            aria-describedby={`${room.id}-description`}
          >
            <img
              src={room.image}
              alt=""
              loading="lazy"
              width="1024"
              height="1024"
            />
            <h2>{room.title}</h2>
            <p id={`${room.id}-description`}>{room.description}</p>
            <span className="enter-room-btn" aria-hidden="true">
              Click here to enter
            </span>
          </Link>
        ))}
      </div>
    </main>
  )
}

export default RoomsPage
