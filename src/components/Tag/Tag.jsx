import './Tag.css'

/* tone: success | error | warning | tint | neutral */
export default function Tag({ children, tone = 'tint', icon: Icon }) {
  return (
    <span className={`tag tag--${tone}`}>
      {Icon && <Icon size={14} strokeWidth={1.5} aria-hidden="true" />}
      {children}
    </span>
  )
}
