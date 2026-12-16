import './HeroImage.css'

/* 3D hero icon – only for hero moments (welcome, booked, sealed, published, empty). */
export default function HeroImage({ src, highlight = false, size = 'default' }) {
  return (
    <div className={`hero-image hero-image--${size} ${highlight ? 'hero-image--highlight' : ''}`}>
      <img src={src} alt="" />
    </div>
  )
}
