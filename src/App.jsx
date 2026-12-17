import { Routes, Route } from 'react-router'
import './App.css'
import HomePage from './pages/HomePage.jsx'
import RoomsPage from './pages/RoomsPage.jsx'
import PracticeRoom from './rooms/practice-room/PracticeRoom.jsx'
import ComingSoon from './components/ComingSoon.jsx'
import RoomGuard from './components/RoomGuard.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/rooms" element={<RoomsPage />} />
      <Route
        path="/rooms/practice-room"
        element={
          <RoomGuard roomId="practice-room">
            <PracticeRoom />
          </RoomGuard>
        }
      />
      <Route
        path="/rooms/:roomId"
        element={
          <RoomGuard>
            <ComingSoon />
          </RoomGuard>
        }
      />
    </Routes>
  )
}

export default App
