export const stats = [
  { label: 'צפיות', value: 23, note: '+5 מאתמול' },
  { label: 'מתאימים', value: 14, note: 'מתוך 19 פניות' },
  { label: 'קבעו צפייה', value: 6, note: 'מתוך 10 מקומות' },
]

export const questions = [
  { id: 'q1', name: 'מאיה לוי', initial: 'מ', text: 'אפשר להכניס מכונת כביסה לחדר הרחצה?', time: 'לפני שעה' },
  { id: 'q2', name: 'דניאל כהן', initial: 'ד', text: 'האם ועד הבית כולל ניקיון חדר מדרגות?', time: 'לפני 3 שעות' },
]

export const publishSteps = ['פרטים', 'צילום', 'מועדים', 'תשלום']

export const plans = [
  {
    id: 'plus',
    name: 'פרימיום',
    price: '199',
    note: '60 יום · מקום ראשון בחיפוש',
    features: ['קידום בראש תוצאות החיפוש', 'פרסום ל-60 יום + דוח כניסה חתום', 'בוט עונה וסינון אוטומטי ללא הגבלה'],
  },
  { id: 'basic', name: 'בסיס', price: '99', note: '30 יום · סינון וקביעת צפייה קבוצתית', features: [] },
]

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
