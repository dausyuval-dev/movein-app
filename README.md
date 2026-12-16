# MoveIn – שכירות בלי מתווך

Frontend של MoveIn (שיעור 6 בקורס Vibe Coding): אפליקציית React שמתרגמת את 26 המסכים שעוצבו ב-Google Stitch לממשק עובד עם ניווט, בעברית, RTL ו-mobile first. כל הנתונים סטטיים (Dummy data), אין Backend.

## הרצה
```bash
npm install
npm run dev
```
פותחים בדפדפן את הכתובת שמופיעה בטרמינל (בדרך כלל http://localhost:5173).
העמוד `/screens` מציג את כל 26 המסכים עם קישור לכל אחד.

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
| `src/pages/` | עמוד לכל מסך |
| `src/data/` | נתוני דמו |

## מסכים וכתובות
ראו `docs/TASKS.md` (טבלת Routes) או את העמוד `/screens` באפליקציה.
