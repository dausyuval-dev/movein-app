import { Camera, ArrowLeft } from 'lucide-react'
import Stepper from '../components/Stepper/Stepper'
import PhotoStamp from '../components/PhotoStamp/PhotoStamp'
import Segmented from '../components/Segmented/Segmented'
import TextField from '../components/TextField/TextField'
import Button from '../components/Button/Button'
import BottomAction from '../components/BottomAction/BottomAction'
import Num from '../components/Num/Num'
import { reportRooms, roomPhotos } from '../data/report'
import './ReportPages.css'

/* Screen 23 – condition report: document one room (photos + condition + note). */
export default function ReportRoomPage() {
  return (
    <>
      <Stepper steps={reportRooms} current={2} />
      <div className="section-head">
        <h1 className="report__room-title">תיעוד חדר שינה</h1>
        <span className="muted">
          מינימום <Num>2</Num> תמונות
        </span>
      </div>

      <div className="report__photos">
        {roomPhotos.map((p) => (
          <div key={p.id} className="report__photo">
            <img src={p.src} alt={`חדר שינה, תמונה ${p.id}`} className={p.zoom ? `report__zoom--${p.zoom}` : ''} />
            <span className="report__stamp">
              <PhotoStamp date={p.date} time={p.time} />
            </span>
          </div>
        ))}
        <button type="button" className="report__add">
          <span className="report__add-icon">
            <Camera size={18} strokeWidth={1.5} aria-hidden="true" />
          </span>
          צילום תמונה
        </button>
      </div>

      <section className="section">
        <h2 className="report__label">מצב החדר</h2>
        <Segmented label="מצב החדר" options={['תקין', 'בלאי סביר', 'פגום']} />
      </section>

      <section className="section">
        <TextField id="note" label="הערה לחדר" multiline defaultValue="קירות צבועים בלבן, פרקט במצב מצוין ללא שריטות" />
      </section>

      <BottomAction>
        <Button to="/reports/r-12" icon={ArrowLeft} full>
          שמירה והמשך לאמבטיה
        </Button>
      </BottomAction>
    </>
  )
}
