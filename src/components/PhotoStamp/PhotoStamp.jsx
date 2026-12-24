import { Camera } from 'lucide-react'
import './PhotoStamp.css'

/* The product's signature detail: server capture date on every photo. */
export default function PhotoStamp({ date, time, icon = true }) {
  return (
    <span className="photo-stamp" dir="ltr">
      {date}
      {time && <> · {time}</>}
      {icon && <Camera size={12} strokeWidth={1.5} aria-hidden="true" />}
    </span>
  )
}
