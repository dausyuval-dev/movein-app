import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronDown, Link2, RefreshCw, BellPlus, ShieldCheck, WifiOff } from 'lucide-react'
import SearchBar from '../components/SearchBar/SearchBar'
import ListingCard from '../components/ListingCard/ListingCard'
import EmptyState from '../components/EmptyState/EmptyState'
import Skeleton from '../components/Skeleton/Skeleton'
import Button from '../components/Button/Button'
import Card from '../components/Card/Card'
import Num from '../components/Num/Num'
import { searchResults, filters } from '../data/listings'
import houseSearch from '../assets/img/3d-house.svg'
import './SearchPage.css'

/* Screens 6–9 – search and its states: ?state=loading | empty | offline */
export default function SearchPage() {
  const [params] = useSearchParams()
  const state = params.get('state')

  const subtitle = {
    loading: 'מחפש דירות שמתאימות לפרופיל שלך',
    empty: 'חיפוש · תל אביב',
    offline: 'חיפוש · תל אביב',
  }[state] ?? 'שכירות בלי מתווך · תל אביב והמרכז'

  return (
    <>
      <div className="page-title">
        <h1>דירות להשכרה</h1>
        <p className="muted">{subtitle}</p>
      </div>

      <div className="search__tools">
        {state === 'empty' && <SearchBar value="פלורנטין · עד 4,500 ₪ · חיות" endIcon="clear" />}
        {state === 'offline' && <SearchBar endIcon="offline" />}
        {state === 'loading' && <SearchBar value="תל אביב · מרכז העיר" />}
        {!state && <SearchBar />}

        {!state && <FilterChips />}
        {!state && <YadLinkCard />}
      </div>

      {state === 'loading' && <LoadingResults />}

      {state === 'empty' && (
        <div className="search__state">
          <EmptyState as="h2" image={houseSearch} title="אין דירות שמתאימות לסינון" text="אפשר לנקות חלק מהמסננים או לשמור התראה לרגע שתעלה דירה מתאימה">
            <Button to="/search" full>
              ניקוי סינון
            </Button>
            <Button variant="secondary" icon={BellPlus} full>
              שמירת חיפוש והתראה
            </Button>
          </EmptyState>
        </div>
      )}

      {state === 'offline' && (
        <div className="search__state">
          <EmptyState as="h2" icon={WifiOff} title="אין חיבור לאינטרנט" text="בדקו את החיבור לרשת ונסו לטעון את הדירות שוב">
            <Button to="/search" icon={RefreshCw} full>
              ניסיון נוסף
            </Button>
            <p className="muted search__safe">
              <ShieldCheck size={16} strokeWidth={1.5} aria-hidden="true" /> הנתונים שלך שמורים
            </p>
          </EmptyState>
        </div>
      )}

      {!state && (
        <section className="section">
          <div className="section-head">
            <h2>מתאימות לך</h2>
            <span className="muted">
              <Num>{searchResults.length}</Num> דירות
            </span>
          </div>
          <div className="search__grid">
            {searchResults.map((item) => (
              <ListingCard key={item.slug} item={item} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}

function FilterChips() {
  const [active, setActive] = useState([filters[0]])
  const toggle = (f) => setActive(active.includes(f) ? active.filter((x) => x !== f) : [...active, f])
  return (
    <div className="search__filters" role="group" aria-label="סינון">
      {filters.map((f) => (
        <button key={f} type="button" className={`search__chip ${active.includes(f) ? 'search__chip--active' : ''}`} aria-pressed={active.includes(f)} onClick={() => toggle(f)}>
          {f}
          <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
      ))}
    </div>
  )
}

function YadLinkCard() {
  return (
    <Card className="search__link">
      <p className="search__link-title">
        <Link2 size={18} strokeWidth={1.5} aria-hidden="true" />
        קיבלת לינק ממודעה ביד2? אפשר להדביק כאן
      </p>
      <div className="search__link-row">
        <label htmlFor="yad2" className="sr-only">
          לינק למודעה
        </label>
        <input id="yad2" dir="ltr" placeholder="https://yad2.co.il/item/..." className="search__link-input" />
        <Button to="/l/bialik-12" size="small">
          פתיחה
        </Button>
      </div>
    </Card>
  )
}

function LoadingResults() {
  return (
    <div className="search__loading" aria-busy="true" aria-label="טוען דירות">
      <div className="search__filters">
        {[1, 2, 3, 4].map((n) => (
          <Skeleton key={n} height="var(--button-small-height)" width="var(--hero-icon)" round />
        ))}
      </div>
      {[1, 2].map((n) => (
        <Card key={n} className="stack" flat>
          <Skeleton height="calc(var(--hero-icon) * 1.8)" />
          <Skeleton width="40%" height="var(--space-6)" />
          <Skeleton width="70%" />
          <Skeleton height="var(--touch-target)" />
        </Card>
      ))}
    </div>
  )
}
