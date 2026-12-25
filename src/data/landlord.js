import { photos } from './listings'

export const stats = [
  { label: 'צפיות', value: 23, note: '+5 מאתמול' },
  { label: 'מתאימים', value: 14, note: 'מתוך 19 פניות' },
  { label: 'קבעו צפייה', value: 6, note: 'מתוך 10 מקומות' },
]

export const questions = [
  { id: 'q1', name: 'מאיה לוי', initial: 'מ', text: 'אפשר להכניס מכונת כביסה לחדר הרחצה?', time: 'לפני שעה' },
  { id: 'q2', name: 'דניאל כהן', initial: 'ד', text: 'האם ועד הבית כולל ניקיון חדר מדרגות?', time: 'לפני 3 שעות' },
]

export const publishSteps = ['פרטים', 'צילום', 'מועדים', 'אישור']

export const publishedSlots = [
  { id: 'p1', day: "יום ה'", date: '17.12', time: '18:00', capacity: 10 },
  { id: 'p2', day: 'שבת', date: '19.12', time: '11:00', capacity: 8 },
]

export const features = ['מעלית', 'חניה', 'מזגן', 'ממ"ד', 'מרפסת']

export const candidates = [
  { name: 'מאיה לוי', note: 'ערבות לחוזה', match: true },
  { name: 'דניאל כהן', note: 'זוג, כניסה גמישה', match: true },
  { name: 'יואב רז', note: 'כניסה רק באפריל', match: false },
]

/* A second apartment of the same landlord: the rental ended, so its move-out report is ready */
export const pastRental = {
  title: 'הרצל 48, גבעתיים',
  photo: photos.herzlLiving,
  rooms: 3.5,
  price: '6,400',
  ended: '30.11.2026',
  reportUrl: '/reports/r-08/exit',
}
