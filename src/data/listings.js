/* Static dummy data only (lesson 6). Lesson 7 turns these fields into DB tables. */
import living from '../assets/img/room-living.svg'
import kitchen from '../assets/img/room-kitchen.svg'
import bedroom from '../assets/img/room-bedroom.svg'

export const roomImages = { living, kitchen, bedroom }

export const listing = {
  slug: 'bialik-12',
  title: '3 חדרים מוארת ברחוב ביאליק, רמת גן',
  shortTitle: '3 חדרים · רחוב ביאליק',
  area: 'רחוב ביאליק, רמת גן',
  exactAddress: 'ביאליק 12, דירה 4, רמת גן',
  addressNote: 'בעל הדירה אבי ימתין בכניסה לבניין',
  price: '5,800',
  rooms: 3,
  sizeM2: 75,
  floor: 2,
  entryDate: '01.02.2027',
  verifiedDate: '02.12',
  landlord: 'אבי כהן',
  description:
    'דירה מוארת ושקטה בקומה 2 עם מעלית, מטבח משופץ, מרפסת שמש קטנה וחניה בטאבו. 5 דקות הליכה מהבורסה ומהרכבת הקלה.',
  photos: [
    { src: living, label: 'סלון', date: '02.12', time: '10:43' },
    { src: kitchen, label: 'מטבח', date: '02.12', time: '10:47' },
    { src: bedroom, label: 'חדר שינה', date: '02.12', time: '10:52' },
  ],
  amenities: ['מעלית', 'מרפסת שמש', 'חניה בטאבו', 'מזגן', 'ממ"ד', 'חיות מחמד בתיאום'],
  requirements: [
    { label: 'תקציב תואם', value: '4,000–7,000 ₪' },
    { label: 'תאריך כניסה תואם', value: '01.02.2027' },
    { label: 'ערבות לחוזה מאומתת', value: '' },
  ],
  nextViewing: { day: "יום ה'", date: '17.12', time: '18:00', seats: '4/10' },
}

export const searchResults = [
  { ...listing, match: true },
  {
    slug: 'florentin-5',
    title: '2.5 חדרים בפלורנטין',
    area: 'פלורנטין, תל אביב',
    price: '6,200',
    rooms: 2.5,
    sizeM2: 62,
    floor: 3,
    verifiedDate: '30.11',
    photo: kitchen,
    nextViewing: { date: '18.12', time: '19:00', seats: '7/10' },
    match: false,
  },
  {
    slug: 'dizengoff-112',
    title: '3 חדרים בדיזנגוף 112',
    area: 'דיזנגוף 112, תל אביב',
    price: '5,800',
    rooms: 3,
    sizeM2: 75,
    floor: 2,
    verifiedDate: '02.12',
    photo: bedroom,
    nextViewing: { date: '17.12', time: '18:00', seats: '6/10' },
    match: true,
  },
]

export const filters = ['מחיר', 'חדרים', 'חיות', 'תאריך כניסה']
