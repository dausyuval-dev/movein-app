import { useSearchParams } from 'react-router-dom'
import { Lock } from 'lucide-react'
import Card from '../components/Card/Card'
import CheckList from '../components/CheckList/CheckList'
import Tag from '../components/Tag/Tag'
import TextField from '../components/TextField/TextField'
import Button from '../components/Button/Button'
import BottomAction from '../components/BottomAction/BottomAction'
import Num from '../components/Num/Num'
import { candidates } from '../data/landlord'
import { listing } from '../data/listings'
import { REPORT_PRICE, reportIncludes } from '../data/pricing'
import './ReportPages.css'

/* The only payment in the product: the landlord chose a renter and opens the move-in report. */
export default function OpenReportPage() {
  const [params] = useSearchParams()
  const renter = candidates.find((c) => c.name === params.get('renter'))?.name ?? candidates[0].name
  return (
    <>
      <div className="page-title">
        <h1>יש שוכר. פותחים דוח כניסה</h1>
        <p className="muted">זה התשלום היחיד, ורק בעל הדירה משלם</p>
      </div>
      <div className="stack">
        <Card className="report__who">
          <img src={listing.photos[0].src} alt="" />
          <div>
            <h2>ביאליק 12, רמת גן</h2>
            <p className="muted">
              עם {renter} · כניסה <Num>{listing.entryDate}</Num>
            </p>
          </div>
        </Card>

        <Card className="stack">
          <div className="section-head">
            <h2>דוח כניסה ויציאה</h2>
            <Num className="price">{REPORT_PRICE} ₪</Num>
          </div>
          <CheckList items={reportIncludes} />
          <p className="muted">תשלום אחד לכל השכירות. בלי מנוי ובלי אחוזים.</p>
        </Card>

        <Card className="stack">
          <div className="section-head">
            <h2>פרטי תשלום</h2>
            <Tag tone="neutral">תשלום דמו לצורכי הקורס</Tag>
          </div>
          <TextField id="card" label="מספר כרטיס" defaultValue="•••• 1924" dir="ltr" />
          <div className="report__card-row">
            <TextField id="exp" label="תוקף" defaultValue="08/28" dir="ltr" />
            <TextField id="cvv" label="CVV" defaultValue="•••" dir="ltr" />
          </div>
        </Card>
      </div>
      <BottomAction>
        <Button to="/reports/r-12/room" icon={Lock} full>
          תשלום ופתיחת הדוח
        </Button>
      </BottomAction>
    </>
  )
}
