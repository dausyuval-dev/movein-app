import './EmptyState.css'

/* One illustration, one title, one sentence, then actions (children). */
export default function EmptyState({ image, title, text, children, boxed = true }) {
  return (
    <div className={`empty-state ${boxed ? 'empty-state--boxed' : ''}`}>
      {image && (
        <div className="empty-state__image">
          <img src={image} alt="" />
        </div>
      )}
      <h1 className="empty-state__title">{title}</h1>
      {text && <p className="empty-state__text">{text}</p>}
      {children && <div className="empty-state__actions">{children}</div>}
    </div>
  )
}
