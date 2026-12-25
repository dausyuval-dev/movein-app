import { FileDown, ShieldCheck } from 'lucide-react'
import BeforeAfter from '../components/BeforeAfter/BeforeAfter'
import StatRow from '../components/StatRow/StatRow'
import IconTile from '../components/IconTile/IconTile'
import Button from '../components/Button/Button'
import Num from '../components/Num/Num'
import { exitReport } from '../data/report'
import './ReportPages.css'

/* Move-out report: every room next to its move-in photo. Shows facts, does not decide about the deposit. */
export default function ExitReportPage() {
  const { address, renter, entry, exit, rooms } = exitReport
  const changed = rooms.filter((r) => r.changed)
  return (
    <>
      <div className="page-title">
        <h1>דוח יציאה מול דוח כניסה</h1>
        <p className="muted">
          {address} · {renter} · <Num>{entry}</Num> עד <Num>{exit}</Num>
        </p>
      </div>
      <StatRow
        stats={[
          { label: 'חדרים', value: rooms.length },
          { label: 'ללא שינוי', value: rooms.length - changed.length },
          { label: 'עם שינוי', value: changed.length, note: changed.map((r) => r.name).join(', ') },
        ]}
      />
      <section className="section">
        <h2>חדר מול חדר</h2>
        <div className="report__compare">
          {rooms.map((r) => (
            <BeforeAfter key={r.name} room={r} />
          ))}
        </div>
      </section>
      <section className="section">
        <div className="report__locked-note">
          <IconTile icon={ShieldCheck} tone="success" />
          <p>שני הצדדים חתמו והדוח נעול. הוא מראה מה השתנה, וההחלטה על הפיקדון נשארת ביניכם.</p>
        </div>
        <div className="btn-row">
          <Button icon={FileDown} variant="secondary">
            הורדת PDF
          </Button>
          <Button to="/listings/new/details">פרסום הדירה מחדש, בחינם</Button>
        </div>
      </section>
    </>
  )
}
