import { SectionHead } from '../../components/SectionHead/SectionHead'
import ListingCard from '../../components/ListingCard/ListingCard'
import Button from '../../components/Button/Button'
import { Reveal } from '../../components/Reveal/Reveal'
import { listings } from '../../data/listings'
import './Listings.css'

export function Listings() {
  return (
    <section className="lp-section" id="listings">
      <div className="wrap">
        <SectionHead
          eyebrow="מחפשים דירה? לשוכרים הכול חינם"
          title={<>דירות אמיתיות,<br />בתמונות שצולמו במקום</>}
          side="כל תמונה צולמה בתוך האפליקציה, ותאריך הצילום מופיע עליה. מה שרואים זה מה שמקבלים, וקובעים צפייה בלי טלפונים ובלי דמי תיווך."
        />
        <div className="listings-grid">
          {listings.map((l, i) => (
            <Reveal key={l.slug} delay={i * 90}><ListingCard item={l} /></Reveal>
          ))}
        </div>
        <div className="btn-row center listings-more">
          <Button to="/search">לכל הדירות</Button>
          <Button to="/me/profile" variant="secondary">יצירת פרופיל התאמה</Button>
        </div>
        <p className="sample-note center">דירות לדוגמה. התמונות להמחשה בלבד.</p>
      </div>
    </section>
  )
}
