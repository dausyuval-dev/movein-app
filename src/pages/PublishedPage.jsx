import { Share2, Check, Plus } from 'lucide-react'
import Stepper from '../components/Stepper/Stepper'
import HeroImage from '../components/HeroImage/HeroImage'
import Card from '../components/Card/Card'
import CopyButton from '../components/CopyButton/CopyButton'
import Button from '../components/Button/Button'
import BottomAction from '../components/BottomAction/BottomAction'
import { publishSteps } from '../data/landlord'
import house from '../assets/img/3d-house.svg'
import './PublishedPage.css'

/* Screen 21 – listing published: public link + QR to share in the Yad2 ad. */
export default function PublishedPage() {
  return (
    <div className="published">
      <Stepper steps={publishSteps} current={4} />
      <HeroImage src={house} />
      <div className="published__title">
        <h1>הדירה פורסמה, בחינם</h1>
        <p className="muted">ביאליק 12, רמת גן · זמינה עכשיו לשוכרים</p>
      </div>

      <Card className="stack">
        <h2 className="published__label">הקישור הציבורי שלך לשיתוף</h2>
        <div className="published__link">
          <span dir="ltr">movein.co.il/l/bialik-12</span>
          <CopyButton text="movein.co.il/l/bialik-12" />
        </div>
        <div className="published__qr" role="img" aria-label="קוד QR לדף הדירה">
          {Array.from({ length: 49 }).map((_, i) => (
            <span key={i} className={QR_ON.has(i) ? 'on' : ''} />
          ))}
        </div>
        <p className="muted published__qr-note">סריקה לפתיחת עמוד הדירה</p>
      </Card>

      <p className="published__check muted">
        <Check size={16} strokeWidth={1.5} aria-hidden="true" />
        כדאי להדביק את הקישור במודעה ביד2
      </p>

      <BottomAction>
        <Button icon={Share2} full>
          שיתוף בוואטסאפ
        </Button>
        <Button to="/dashboard" variant="secondary" full>
          ללוח הבקרה
        </Button>
        <Button to="/listings/new/details" variant="ghost" icon={Plus} full>
          הוספת דירה נוספת
        </Button>
      </BottomAction>
    </div>
  )
}

/* Static dummy QR pattern (7x7) */
const QR_ON = new Set([0, 1, 2, 4, 5, 6, 7, 9, 11, 13, 14, 15, 16, 18, 19, 20, 22, 24, 26, 28, 29, 30, 31, 33, 35, 37, 40, 42, 43, 44, 46, 48])
