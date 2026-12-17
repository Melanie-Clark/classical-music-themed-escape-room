import { Link } from 'react-router'
import './HomePage.css'

function HomePage() {
  return (
    <main className="home-page">
      <h1>Classical Music Themed Escape room</h1>

      <p>
        Tonight is your big concert. You've come to the old conservatory early
        to warm up, but the building has other ideas. One by one, its rooms
        lock you in, and only a real musician can find the way out. Make it
        through all nine rooms to reach the Concert Hall before the curtain
        goes up. The old caretaker can't open the doors either, but he'll help
        you over the speaker when you're stuck.
      </p>

      <Link to="/rooms" id="enter-btn">
        Enter
      </Link>

      <section className="how-to-play" aria-labelledby="how-to-play-title">
        <h2 id="how-to-play-title">How to Play</h2>
        <ol>
          <li>Choose a room to begin your adventure.</li>
          <li>Look for objects that glow to find puzzles.</li>
          <li>Solve the puzzles in order to make progress.</li>
          <li>Escape the room to unlock the next one.</li>
        </ol>
        <p>Your progress is saved in this browser.</p>
      </section>
    </main>
  )
}

export default HomePage
