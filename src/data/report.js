import { roomImages } from './listings'

export const reportRooms = ['סלון', 'מטבח', 'חדר שינה', 'אמבטיה']

export const roomPhotos = [
  { id: 1, src: roomImages.bedroom, date: '15.12', time: '14:22' },
  { id: 2, src: roomImages.bedroom, date: '15.12', time: '14:23' },
  { id: 3, src: roomImages.bedroom, date: '15.12', time: '14:24' },
]

export const roomSummary = [
  { name: 'סלון', photos: 4, condition: 'תקין', tone: 'success', img: roomImages.living },
  { name: 'מטבח', photos: 3, condition: 'בלאי סביר', tone: 'warning', img: roomImages.kitchen },
  { name: 'חדר שינה', photos: 3, condition: 'תקין', tone: 'success', img: roomImages.bedroom },
]

export const signedAt = { date: '15.12.2026', time: '14:32' }
