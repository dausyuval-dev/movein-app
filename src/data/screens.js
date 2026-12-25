/* The 26 screens from the lesson-5 design, grouped, with their URL. */
export const SCREENS = [
  { group: 'כניסה והרשמה', items: [
    [1, 'פתיחה', '/welcome'],
    [2, 'הרשמה והתחברות', '/auth'],
    [3, 'אימות מייל', '/auth/verify'],
    [4, 'בחירת תפקיד', '/auth/role'],
    [5, 'פרופיל שוכר', '/me/profile'],
  ] },
  { group: 'שוכר: חיפוש ודירה', items: [
    [6, 'חיפוש דירות', '/search'],
    [7, 'חיפוש: טעינה', '/search?state=loading'],
    [8, 'חיפוש: אין תוצאות', '/search?state=empty'],
    [9, 'חיפוש: אין חיבור', '/search?state=offline'],
    [10, 'עמוד דירה', '/l/bialik-12'],
    [11, 'שאלות לבוט', '/l/bialik-12/ask'],
  ] },
  { group: 'שוכר: קביעת צפייה', items: [
    [12, 'קביעת צפייה', '/l/bialik-12/book'],
    [13, 'המשבצת התמלאה', '/l/bialik-12/book?state=full'],
    [14, 'לא מתאים לפרופיל', '/l/bialik-12/book?state=not-eligible'],
    [15, 'הצפייה נקבעה', '/l/bialik-12/booked'],
  ] },
  { group: 'בעל דירה', items: [
    [16, 'לוח בעל דירה: ריק', '/dashboard?state=empty'],
    [17, 'פרסום 1: פרטים', '/listings/new/details'],
    [18, 'פרסום 2: צילום', '/listings/new/photos'],
    [19, 'פרסום 3: מועדים', '/listings/new/slots'],
    [20, 'פרסום 4: אישור', '/listings/new/confirm'],
    [21, 'הדירה פורסמה', '/listings/new/published'],
    [22, 'לוח בעל דירה', '/dashboard'],
  ] },
  { group: 'דוח מצב והגדרות', items: [
    [23, 'דוח מצב: תיעוד חדר', '/reports/r-12/room'],
    [24, 'דוח מצב: סיכום', '/reports/r-12'],
    [25, 'דוח מצב: נעול', '/reports/r-12/locked'],
    [26, 'הגדרות ופרטיות', '/settings'],
  ] },
]

/* Screens added after lesson 5, with the new price model */
export const NEW_SCREENS = [
  ['דף הבית', '/'],
  ['פתיחת דוח כניסה ותשלום', '/reports/new'],
  ['דוח יציאה מול כניסה', '/reports/r-08/exit'],
]
