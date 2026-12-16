import ListingCard from '../components/ListingCard/ListingCard'
import { searchResults } from '../data/listings'

/* Renter tab "שמורים" – reuses ListingCard. */
export default function SavedPage() {
  const saved = searchResults.filter((l) => l.match)
  return (
    <>
      <div className="page-title">
        <h1>דירות שמורות</h1>
        <p className="muted">דירות שסימנת בלב</p>
      </div>
      <div className="stack">
        {saved.map((item) => (
          <ListingCard key={item.slug} item={item} />
        ))}
      </div>
    </>
  )
}
