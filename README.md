# MoveIn – שכירות בלי מתווך

Frontend של MoveIn (שיעור 6 בקורס Vibe Coding): אפליקציית React עם דף בית שמציג את המוצר, ו-26 המסכים שעוצבו ב-Google Stitch כממשק עובד עם ניווט. בעברית, RTL ו-mobile first. כל הנתונים סטטיים (Dummy data), אין Backend.

## הרצה
```bash
npm install
npm run dev
```
פותחים בדפדפן את הכתובת שמופיעה בטרמינל (בדרך כלל http://localhost:5173).
דף הבית הוא `/`. העמוד `/screens` מציג את כל 26 המסכים עם קישור לכל אחד, ואחריהם המסכים שנוספו בפיתוח.

## Stack
Vite · React · React Router · CSS Variables (בלי Tailwind) · lucide-react לאייקונים.

## מבנה
| תיקייה / קובץ | מה יש בה |
|---|---|
| `DESIGN.md` | ה-Design System מ-Stitch – מקור האמת לעיצוב |
| `CLAUDE.md` | כללי הפרויקט לסוכן הקוד |
| `docs/PRD.md`, `docs/TASKS.md` | מה האפליקציה עושה, תוכנית העבודה ומפת ה-URL |
| `design-reference/` | צילומי 26 המסכים ו-HTML שיוצא מ-Stitch |
| `src/styles/globals.css` | כל הצבעים, הפונטים, הריווחים והפינות כ-CSS Variables |
| `src/components/` | רכיב בכל תיקייה (Navbar, Footer, AppLayout, Button, ListingCard, SlotCard…) |
| `src/sections/` | 13 המקטעים של דף הבית (Hero, Listings, Pricing, Faq…) |
| `src/pages/` | עמוד לכל מסך |
| `src/data/` | נתוני דמו |

## מסכים וכתובות
ראו `docs/TASKS.md` (טבלת Routes) או את העמוד `/screens` באפליקציה.

## למה דף הבית שונה מהעיצוב בשיעור 5
בשיעור 5 עוצבו 26 מסכי מובייל. בזמן הפיתוח נוסף דף בית שמסביר את המוצר, ותצוגת הדסקטופ שופרה. הצבעים, הפונט והרכיבים הם אותו Design System, והתוספות מתועדות ב-`DESIGN.md` סעיף 8. הגרסה הקודמת שמורה ב-commit `d1fe348`.

## המודל העסקי
פרסום, סינון וצפיות בחינם, ולשוכר הכול חינם. בעל הדירה משלם 99 ₪ פעם אחת לכל שכירות, כשהוא פותח דוח כניסה חתום. דוח היציאה, שמשווה לדוח הכניסה, כלול. המחיר מוגדר במקום אחד: `src/data/pricing.js`. התשלום באפליקציה הוא דמו.

## קרדיטים
תמונות הדירות: Unsplash (רישיון לשימוש חופשי). כל הנתונים הם נתוני דוגמה.
