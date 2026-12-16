import './IconTile.css'

/* Small Lucide icon on a light-blue tile, used to lead a row. */
export default function IconTile({ icon: Icon, size = 'default', tone = 'tint' }) {
  return (
    <span className={`icon-tile icon-tile--${size} icon-tile--${tone}`} aria-hidden="true">
      <Icon size={18} strokeWidth={1.5} />
    </span>
  )
}
