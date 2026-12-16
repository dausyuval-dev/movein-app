import { Search, SlidersHorizontal, X, WifiOff } from 'lucide-react'
import './SearchBar.css'

/* Search field with an end action (filters / clear / offline icon). */
export default function SearchBar({ value = '', placeholder = 'חיפוש עיר או שכונה', endIcon = 'filters' }) {
  const End = { filters: SlidersHorizontal, clear: X, offline: WifiOff }[endIcon]
  return (
    <div className="search-bar">
      <Search size={18} strokeWidth={1.5} aria-hidden="true" />
      <label htmlFor="search" className="sr-only">
        חיפוש
      </label>
      <input id="search" defaultValue={value} placeholder={placeholder} />
      <button type="button" className="search-bar__end" aria-label="סינון">
        <End size={18} strokeWidth={1.5} />
      </button>
    </div>
  )
}
