import './Card.css'

/* White card with hairline border. `highlight` = the one amber moment of the screen. */
export default function Card({ children, highlight = false, flat = false, as: Tag = 'div', className = '', ...rest }) {
  return (
    <Tag className={`card ${highlight ? 'card--highlight' : ''} ${flat ? 'card--flat' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
