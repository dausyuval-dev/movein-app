import './BottomAction.css'

/* The one primary action of a screen, pinned to the bottom on mobile. */
export default function BottomAction({ children, withTabs = false }) {
  return (
    <div className={`bottom-action ${withTabs ? 'bottom-action--tabs' : ''}`}>
      <div className="bottom-action__inner">{children}</div>
    </div>
  )
}
