import { Lock, LockOpen } from 'lucide-react'
import IconTile from '../IconTile/IconTile'
import './LockedAddress.css'

/* Exact address is hidden until the renter books. After booking it opens with the highlight bar. */
export default function LockedAddress({ unlocked = false, address, note }) {
  if (!unlocked) {
    return (
      <div className="locked-address">
        <IconTile icon={Lock} />
        <p>הכתובת המדויקת תיחשף אחרי קביעת צפייה</p>
      </div>
    )
  }
  return (
    <div className="locked-address locked-address--open">
      <IconTile icon={LockOpen} tone="success" />
      <div>
        <p className="locked-address__label">הכתובת המדויקת נחשפה</p>
        <p className="locked-address__value">{address}</p>
        {note && <p className="muted">{note}</p>}
      </div>
    </div>
  )
}
