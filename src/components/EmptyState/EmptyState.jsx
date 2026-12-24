import './EmptyState.css'

/* One illustration, one title, one sentence, then actions (children). */
export default function EmptyState({ image, icon: Icon, title, text, children, boxed = true, as: Title = 'h1' }) {
  return (
    <div className={`empty-state ${boxed ? 'empty-state--boxed' : ''}`}>
      {Icon && (
        <div className="empty-state__image empty-state__image--icon">
          <Icon size={40} strokeWidth={1.25} aria-hidden="true" />
        </div>
      )}
      {image && (
        <div className="empty-state__image">
          <img src={image} alt="" />
        </div>
      )}
      <Title className="empty-state__title">{title}</Title>
      {text && <p className="empty-state__text">{text}</p>}
      {children && <div className="empty-state__actions">{children}</div>}
    </div>
  )
}
