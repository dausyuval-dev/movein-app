import { useState } from 'react'
import { Heart } from 'lucide-react'
import './SaveButton.css'

/* Heart on every photo. Local state only. */
export default function SaveButton({ initial = false }) {
  const [saved, setSaved] = useState(initial)
  return (
    <button type="button" className={`save-button ${saved ? 'save-button--on' : ''}`} aria-pressed={saved} aria-label="שמירת הדירה" onClick={() => setSaved(!saved)}>
      <Heart size={18} strokeWidth={1.5} />
    </button>
  )
}
