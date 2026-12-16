import { MapPinOff } from 'lucide-react'
import EmptyState from '../components/EmptyState/EmptyState'
import Button from '../components/Button/Button'

/* 404 – any unknown URL */
export default function NotFoundPage() {
  return (
    <div className="section">
      <EmptyState icon={MapPinOff} title="העמוד לא נמצא" text="ייתכן שהקישור שגוי או שהדירה כבר הושכרה">
        <Button to="/search" full>
          לחיפוש דירות
        </Button>
        <Button to="/screens" variant="secondary" full>
          לכל המסכים
        </Button>
      </EmptyState>
    </div>
  )
}
