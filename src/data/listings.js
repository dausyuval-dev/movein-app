/* Static dummy data only (lesson 6). Lesson 7 turns these fields into DB tables.
   One source for the home page, search, listing, booking and bot pages. */
import livingSun from '../assets/photos/living-sun.jpg'
import kitchen from '../assets/photos/kitchen.jpg'
import bedroom from '../assets/photos/bedroom.jpg'
import livingWhite from '../assets/photos/living-white.jpg'
import brightRoom from '../assets/photos/bright-room.jpg'
import panorama from '../assets/photos/panorama.jpg'
import dining from '../assets/photos/dining.jpg'
import livingCozy from '../assets/photos/living-cozy.jpg'
import classic from '../assets/photos/apartment-classic.jpg'
import herzlLiving from '../assets/photos/herzl-living.jpg'
import herzlKitchen from '../assets/photos/herzl-kitchen.jpg'
import herzlBedroom from '../assets/photos/herzl-bedroom.jpg'
import herzlBathroom from '../assets/photos/herzl-bathroom.jpg'

export const photos = {
  livingSun, kitchen, bedroom, livingWhite, brightRoom, panorama, dining, livingCozy, classic,
  herzlLiving, herzlKitchen, herzlBedroom, herzlBathroom,
}
export const roomImages = { living: livingSun, kitchen, bedroom }

const requirements = [
  { label: 'תקציב תואם', value: '4,000–7,000 ₪' },
  { label: 'תאריך כניסה תואם', value: '01.02.2027' },
  { label: 'ערבות לחוזה מאומתת', value: '' },
]

export const listings = [
  {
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
    description:
      'דירה מוארת ושקטה בקומה 2 עם מעלית, מטבח משופץ, מרפסת שמש קטנה וחניה בטאבו. 5 דקות הליכה מהבורסה ומהרכבת הקלה.',
    photos: [
      { src: livingSun, label: 'סלון', date: '02.12', time: '10:43' },
      { src: kitchen, label: 'מטבח', date: '02.12', time: '10:47' },
      { src: bedroom, label: 'חדר שינה', date: '02.12', time: '10:52' },
    ],
    amenities: ['מעלית', 'מרפסת שמש', 'חניה בטאבו', 'מזגן', 'ממ"ד', 'חיות מחמד בתיאום'],
    requirements,
    nextViewing: { day: "יום ה'", date: '17.12', time: '18:00', taken: 6, capacity: 10 },
    match: true,
  },
  {
    slug: 'florentin-5',
    title: '2.5 חדרים בפלורנטין, תל אביב',
    shortTitle: '2.5 חדרים · פלורנטין',
    area: 'פלורנטין, תל אביב',
    exactAddress: 'פלורנטין 5, דירה 9, תל אביב',
    addressNote: 'בעלת הדירה שרה תמתין בכניסה לבניין',
    price: '6,200',
    rooms: 2.5,
    sizeM2: 62,
    floor: 3,
    entryDate: '01.02.2027',
    verifiedDate: '30.11',
    description: 'דירה לבנה ומרווחת בלב פלורנטין, עם חלונות גדולים, סלון פתוח ופינת עבודה. קרובה לשוק לוינסקי ולתחבורה ציבורית.',
    photos: [
      { src: livingWhite, label: 'סלון', date: '30.11', time: '16:20' },
      { src: brightRoom, label: 'חדר עבודה', date: '30.11', time: '16:24' },
      { src: panorama, label: 'חלל פתוח', date: '30.11', time: '16:31' },
    ],
    amenities: ['מעלית', 'מרפסת שמש', 'חניה ברחוב', 'מזגן', 'ממ"ק', 'חיות מחמד בתיאום'],
    requirements,
    nextViewing: { day: "יום ו'", date: '18.12', time: '10:00', taken: 7, capacity: 10 },
    match: false,
  },
  {
    slug: 'dizengoff-112',
    title: '3 חדרים קלאסית בדיזנגוף, תל אביב',
    shortTitle: '3 חדרים · דיזנגוף',
    area: 'דיזנגוף, תל אביב',
    exactAddress: 'דיזנגוף 112, דירה 6, תל אביב',
    addressNote: 'בעל הדירה יוסי ימתין בכניסה לבניין',
    price: '6,900',
    rooms: 3,
    sizeM2: 75,
    floor: 2,
    entryDate: '01.02.2027',
    verifiedDate: '02.12',
    description: 'דירה קלאסית עם תקרות גבוהות, פינת אוכל רחבה וסלון נעים. כמה דקות הליכה מכיכר דיזנגוף ומהים.',
    photos: [
      { src: dining, label: 'פינת אוכל', date: '02.12', time: '11:05' },
      { src: livingCozy, label: 'סלון', date: '02.12', time: '11:09' },
      { src: classic, label: 'חדר אורחים', date: '02.12', time: '11:16' },
    ],
    amenities: ['מעלית', 'מרפסת שמש', 'חניה בחניון', 'מזגן', 'מקלט בבניין', 'חיות מחמד בתיאום'],
    requirements,
    nextViewing: { day: 'שבת', date: '19.12', time: '11:00', taken: 2, capacity: 10 },
    match: true,
  },
]

export const listing = listings[0]
export const searchResults = listings
export const getListing = (slug) => listings.find((l) => l.slug === slug)
/* A listing that does not match the renter profile leads to the polite "not eligible" screen */
export const bookingUrl = (l) => `/l/${l.slug}/book${l.match ? '' : '?state=not-eligible'}`
export const freeSeats = (l) => l.nextViewing.capacity - l.nextViewing.taken

export const filters = ['מחיר', 'חדרים', 'חיות', 'תאריך כניסה']
