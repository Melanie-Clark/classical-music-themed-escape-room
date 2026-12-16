import { Link } from 'react-router'
import './HomePage.css'

function HomePage() {
  return (
    <main className="home-page">
      <h1>Classical Music Themed Escape room</h1>
      <p>Please click enter to select a room and to begin your adventure!</p>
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
