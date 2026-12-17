import practiceRoomImg from '../assets/images/rooms/practice-room.webp'
import musicLibraryImg from '../assets/images/rooms/music-library.webp'
import composersStudyImg from '../assets/images/rooms/composers-study.webp'
import baroqueRoomImg from '../assets/images/rooms/baroque-room.webp'
import mozartRoomImg from '../assets/images/rooms/mozart-room.webp'
import operaStageImg from '../assets/images/rooms/opera-stage.webp'
import stringWorkshopImg from '../assets/images/rooms/string-workshop.webp'
import woodwindWorkshopImg from '../assets/images/rooms/woodwind-workshop.webp'
import concertHallImg from '../assets/images/rooms/concert-hall.webp'

const rooms = [
  {
    id: 'practice-room',
    title: 'The Practice Room',
    description:
      'Master the fundamentals before facing greater musical mysteries.',
    image: practiceRoomImg,
    intro:
      "You slip into the practice room for one last run-through. The door swings shut behind you, and the lock clicks. Someone has left sheet music on the piano, and a voice crackles from a speaker: 'Caretaker here. These old doors do this sometimes. I’ll help if you get stuck.' Find the way out.",
    escaped: 'The door swings open. Your cab is waiting!',
  },
  {
    id: 'music-library',
    title: 'The Music Library',
    description: 'Ancient scores hold secrets waiting to be decoded.',
    image: musicLibraryImg,
    intro: '',
    escaped: '',
  },
  {
    id: 'composers-study',
    title: "The Composer's Study",
    description: 'Unravel the hidden messages left behind by musical masters.',
    image: composersStudyImg,
    intro: '',
    escaped: '',
  },
  {
    id: 'baroque-room',
    title: 'The Baroque Room',
    description:
      "Navigate the ornate complexity of Bach's intricate musical puzzles.",
    image: baroqueRoomImg,
    intro: '',
    escaped: '',
  },
  {
    id: 'mozart-room',
    title: 'The Mozart Room',
    description: 'Solve elegant riddles crafted by the genius of Vienna.',
    image: mozartRoomImg,
    intro: '',
    escaped: '',
  },
  {
    id: 'opera-stage',
    title: 'The Opera Stage',
    description: 'Where drama and music collide in spectacular challenges.',
    image: operaStageImg,
    intro: '',
    escaped: '',
  },
  {
    id: 'string-workshop',
    title: 'The String Workshop',
    description: 'Craft your way out using the secrets of violin makers.',
    image: stringWorkshopImg,
    intro: '',
    escaped: '',
  },
  {
    id: 'woodwind-workshop',
    title: 'The Woodwind Workshop',
    description: 'Breathe life into melodies to unlock hidden passages.',
    image: woodwindWorkshopImg,
    intro: '',
    escaped: '',
  },
  {
    id: 'concert-hall',
    title: 'The Concert Hall',
    description:
      'Face the ultimate performance that will determine your escape.',
    image: concertHallImg,
    intro: '',
    escaped: '',
  },
]

export default rooms
