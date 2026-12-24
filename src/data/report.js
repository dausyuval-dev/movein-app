import { photos, roomImages } from './listings'

export const reportRooms = ['סלון', 'מטבח', 'חדר שינה', 'אמבטיה']

export const roomPhotos = [
  { id: 1, src: photos.bedroom, date: '01.02', time: '09:19' },
  { id: 2, src: photos.bedroom, zoom: 'start', date: '01.02', time: '09:20' },
  { id: 3, src: photos.bedroom, zoom: 'end', date: '01.02', time: '09:21' },
]

export const roomSummary = [
  { name: 'סלון', photos: 4, condition: 'תקין', tone: 'success', img: roomImages.living },
  { name: 'מטבח', photos: 3, condition: 'בלאי סביר', tone: 'warning', img: roomImages.kitchen },
  { name: 'חדר שינה', photos: 3, condition: 'תקין', tone: 'success', img: roomImages.bedroom },
]

export const signedAt = { date: '01.02.2027', time: '09:32' }
