import { ShieldCheck, FileDown } from 'lucide-react'
import HeroImage from '../components/HeroImage/HeroImage'
import StatRow from '../components/StatRow/StatRow'
import Button from '../components/Button/Button'
import BottomAction from '../components/BottomAction/BottomAction'
import IconTile from '../components/IconTile/IconTile'
import { signedAt } from '../data/report'
import seal from '../assets/img/3d-seal.svg'
import './ReportPages.css'

/* Screen 25 – report signed and locked. Can never change. */
export default function ReportLockedPage() {
  return (
    <>
      <div className="report__hero">
        <HeroImage src={seal} size="large" highlight />
        <h1>נחתם וננעל</h1>
        <p className="muted">
          נחתם ונעול · <span className="mono">{signedAt.date} · {signedAt.time}</span>
        </p>
      </div>

      <div className="section">
        <StatRow
          stats={[
            { label: 'תמונות', value: 18 },
            { label: 'חדרים', value: 4 },
            { label: 'חתימות', value: 2 },
          ]}
        />
        <div className="report__locked-note">
          <IconTile icon={ShieldCheck} tone="success" />
          <p>הדוח נעול עם חותמת זמן דיגיטלית ואינו ניתן לשינוי. עותק נשלח לשני הצדדים.</p>
        </div>
      </div>

      <BottomAction>
        <Button icon={FileDown} full>
          הורדת PDF
        </Button>
      </BottomAction>
    </>
  )
}
