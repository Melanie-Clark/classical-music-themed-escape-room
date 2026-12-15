import { Routes, Route } from 'react-router'
import './App.css'
import HomePage from './components/HomePage.jsx'
import RoomsGrid from './rooms-grid.jsx'
import PracticeRoom from './rooms/practice-room/practice-room.jsx'
import ComingSoon from './components/ComingSoon.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/rooms" element={<RoomsGrid />} />
      <Route path="/rooms/practice-room" element={<PracticeRoom />} />
      <Route path="/rooms/:roomId" element={<ComingSoon />} />
    </Routes>
  )
}

export default App
