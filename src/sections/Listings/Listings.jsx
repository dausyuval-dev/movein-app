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
          eyebrow="דירות מאומתות"
          title={<>דירות אמיתיות,<br />בתמונות שצולמו במקום</>}
          side="כל תמונה צולמה בתוך האפליקציה, ותאריך הצילום מופיע עליה. מה שרואים זה מה שמקבלים, ואפשר לקבוע צפייה ישר מהכרטיס."
        />
        <div className="listings-grid">
          {listings.map((l, i) => (
            <Reveal key={l.slug} delay={i * 90}><ListingCard item={l} /></Reveal>
          ))}
        </div>
        <div className="btn-row center listings-more">
          <Button to="/search" variant="secondary">לכל הדירות</Button>
        </div>
        <p className="sample-note center">דירות לדוגמה. התמונות להמחשה בלבד.</p>
      </div>
    </section>
  )
}
