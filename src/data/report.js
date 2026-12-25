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

/* Move-out report of an earlier rental, compared with its move-in report */
const entry = '01.12.2025'
const exit = '30.11.2026'
export const exitReport = {
  id: 'r-08',
  address: 'הרצל 48, דירה 7, גבעתיים',
  renter: 'נועם לביא',
  entry,
  exit,
  rooms: [
    { name: 'סלון', img: photos.herzlLiving, changed: true, entry: { date: entry, condition: 'תקין' }, exit: { date: exit, condition: 'סימן חדש בקיר' }, note: 'שני חורי קידוח ליד החלון, שלא היו בדוח הכניסה.' },
    { name: 'מטבח', img: photos.herzlKitchen, changed: false, entry: { date: entry, condition: 'בלאי סביר' }, exit: { date: exit, condition: 'בלאי סביר' } },
    { name: 'חדר שינה', img: photos.herzlBedroom, changed: false, entry: { date: entry, condition: 'תקין' }, exit: { date: exit, condition: 'תקין' } },
    { name: 'אמבטיה', img: photos.herzlBathroom, changed: false, entry: { date: entry, condition: 'תקין' }, exit: { date: exit, condition: 'תקין' } },
  ],
}
