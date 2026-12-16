import { Camera } from 'lucide-react'
import './PhotoStamp.css'

/* The app's signature detail: server capture date on every photo. */
export default function PhotoStamp({ date, time }) {
  return (
    <span className="photo-stamp" dir="ltr">
      {date}
      {time && <> · {time}</>}
      <Camera size={12} strokeWidth={1.5} aria-hidden="true" />
    </span>
  )
}
