/* The business model in one place. Every page that mentions a price reads it from here.
   Publishing, screening and viewings are free. Renters never pay.
   The landlord pays once per rental, when opening the signed move-in report. */
export const REPORT_PRICE = '99'

export const landlordSteps = [
  { title: 'פרסום הדירה', text: 'צילום מאומת, עמוד דירה ולינק אחד לכל ערוץ', price: '0' },
  { title: 'סינון, שאלות וצפיות', text: 'רק מי שמתאים מגיע לערב הצפייה', price: '0' },
  { title: 'מצאתם שוכר? פותחים דוח כניסה', text: 'תשלום אחד לכל שכירות, ודוח היציאה כלול', price: REPORT_PRICE },
]

export const reportIncludes = [
  'דוח כניסה: תמונות ומצב של כל חדר',
  'חתימה של שני הצדדים ונעילה',
  'דוח יציאה שמשווה לדוח הכניסה',
  'עותק PDF לבעל הדירה ולשוכר',
]

export const renterFeatures = ['חיפוש דירות מאומתות', 'קביעת צפייה קבוצתית', 'שאלות לבוט על כל דירה', 'חתימה על דוחות הכניסה והיציאה']

export const comingSoon = ['חוזה שכירות לדוגמה', 'תזכורות תשלום']
