import './Skeleton.css'

/* Plain loading block, no shimmer. */
export default function Skeleton({ height = 'var(--space-4)', width = '100%', round = false }) {
  return <span className={`skeleton ${round ? 'skeleton--round' : ''}`} style={{ height, width }} aria-hidden="true" />
}
