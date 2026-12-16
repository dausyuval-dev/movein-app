import { CalendarDays, FileCheck2 } from 'lucide-react'
import Card from '../components/Card/Card'
import IconTile from '../components/IconTile/IconTile'
import Tag from '../components/Tag/Tag'
import Button from '../components/Button/Button'
import Num from '../components/Num/Num'
import { myViewings } from '../data/viewings'
import './MyViewingsPage.css'

/* Renter tab "הצפיות שלי" – viewings + link to the move-in report. */
export default function MyViewingsPage() {
  return (
    <>
      <div className="page-title">
        <h1>הצפיות שלי</h1>
        <p className="muted">צפיות שנקבעו ודוחות כניסה</p>
      </div>
      <div className="stack">
        {myViewings.map((v) => (
          <Card key={v.id} className="viewing-row">
            <IconTile icon={CalendarDays} />
            <div className="viewing-row__text">
              <h3>{v.listing}</h3>
              <p className="muted">
                <Num>
                  {v.date} · {v.time}
                </Num>
              </p>
            </div>
            <Tag tone={v.status === 'נקבעה' ? 'success' : 'neutral'}>{v.status}</Tag>
          </Card>
        ))}
        <Card className="viewing-row">
          <IconTile icon={FileCheck2} />
          <div className="viewing-row__text">
            <h3>דוח כניסה · ביאליק 12</h3>
            <p className="muted">ממתין לחתימה שלך</p>
          </div>
          <Button to="/reports/r-12" size="small">
            לדוח
          </Button>
        </Card>
      </div>
    </>
  )
}
