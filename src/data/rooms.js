import practiceRoomImg from '../assets/images/rooms/practice-room.webp'
import musicLibraryImg from '../assets/images/rooms/music-library.webp'
import composersStudyImg from '../assets/images/rooms/composers-study.webp'
import baroqueRoomImg from '../assets/images/rooms/baroque-room.webp'
import mozartRoomImg from '../assets/images/rooms/mozart-room.webp'
import operaStageImg from '../assets/images/rooms/opera-stage.webp'
import stringWorkshopImg from '../assets/images/rooms/string-workshop.webp'
import woodwindWorkshopImg from '../assets/images/rooms/woodwind-workshop.webp'
import concertHallImg from '../assets/images/rooms/concert-hall.webp'

import practiceRoomCardImg from '../assets/images/rooms/cards/practice-room.webp'
import musicLibraryCardImg from '../assets/images/rooms/cards/music-library.webp'
import composersStudyCardImg from '../assets/images/rooms/cards/composers-study.webp'
import baroqueRoomCardImg from '../assets/images/rooms/cards/baroque-room.webp'
import mozartRoomCardImg from '../assets/images/rooms/cards/mozart-room.webp'
import operaStageCardImg from '../assets/images/rooms/cards/opera-stage.webp'
import stringWorkshopCardImg from '../assets/images/rooms/cards/string-workshop.webp'
import woodwindWorkshopCardImg from '../assets/images/rooms/cards/woodwind-workshop.webp'
import concertHallCardImg from '../assets/images/rooms/cards/concert-hall.webp'

// Rooms are listed in play order, which is also their unlock order.
const rooms = [
  {
    id: 'practice-room',
    title: 'The Practice Room',
    description:
      'Master the fundamentals before facing greater musical mysteries.',
    image: practiceRoomImg,
    cardImage: practiceRoomCardImg,
    intro:
      "You slip into the practice room for one last run-through. The door swings shut behind you, and the lock clicks. Someone has left sheet music on the piano, and a voice crackles from a speaker: 'Caretaker here. These old doors do this sometimes. I’ll help if you get stuck.' Find the way out.",
    escaped: 'The door swings open. Your cab is waiting!',
    puzzles: [
      'key-signature',
      'piano-scales',
      'violin-strings',
      'armchair',
      'puzzle-board',
      'practice-room-door',
    ],
    exit: 'practice-room-door',
  },
  {
    id: 'music-library',
    title: 'The Music Library',
    description: 'Ancient scores hold secrets waiting to be decoded.',
    image: musicLibraryImg,
    cardImage: musicLibraryCardImg,
    intro: '',
    escaped: '',
    puzzles: [],
  },
  {
    id: 'composers-study',
    title: "The Composer's Study",
    description: 'Unravel the hidden messages left behind by musical masters.',
    image: composersStudyImg,
    cardImage: composersStudyCardImg,
    intro: '',
    escaped: '',
    puzzles: [],
  },
  {
    id: 'baroque-room',
    title: 'The Baroque Room',
    description:
      "Navigate the ornate complexity of Bach's intricate musical puzzles.",
    image: baroqueRoomImg,
    cardImage: baroqueRoomCardImg,
    intro: '',
    escaped: '',
    puzzles: [],
  },
  {
    id: 'mozart-room',
    title: 'The Mozart Room',
    description: 'Solve elegant riddles crafted by the genius of Vienna.',
    image: mozartRoomImg,
    cardImage: mozartRoomCardImg,
    intro: '',
    escaped: '',
    puzzles: [],
  },
  {
    id: 'opera-stage',
    title: 'The Opera Stage',
    description: 'Where drama and music collide in spectacular challenges.',
    image: operaStageImg,
    cardImage: operaStageCardImg,
    intro: '',
    escaped: '',
    puzzles: [],
  },
  {
    id: 'string-workshop',
    title: 'The String Workshop',
    description: 'Craft your way out using the secrets of violin makers.',
    image: stringWorkshopImg,
    cardImage: stringWorkshopCardImg,
    intro: '',
    escaped: '',
    puzzles: [],
  },
  {
    id: 'woodwind-workshop',
    title: 'The Woodwind Workshop',
    description: 'Breathe life into melodies to unlock hidden passages.',
    image: woodwindWorkshopImg,
    cardImage: woodwindWorkshopCardImg,
    intro: '',
    escaped: '',
    puzzles: [],
  },
  {
    id: 'concert-hall',
    title: 'The Concert Hall',
    description:
      'Face the ultimate performance that will determine your escape.',
    image: concertHallImg,
    cardImage: concertHallCardImg,
    intro: '',
    escaped: '',
    puzzles: [],
  },
]

export default rooms
