import { useState } from 'react'
import { Heart, Share2, Expand } from 'lucide-react'
import PhotoStamp from '../PhotoStamp/PhotoStamp'
import Num from '../Num/Num'
import './PhotoGallery.css'

/* Listing hero gallery: big photo with capture stamp, counter, thumbnails. */
export default function PhotoGallery({ photos }) {
  const [index, setIndex] = useState(0)
  const photo = photos[index]
  return (
    <section className="gallery" aria-label="תמונות הדירה">
      <div className="gallery__main">
        <img src={photo.src} alt={photo.label} />
        <div className="gallery__actions">
          <button type="button" aria-label="שמירה">
            <Heart size={18} strokeWidth={1.5} />
          </button>
          <button type="button" aria-label="שיתוף">
            <Share2 size={18} strokeWidth={1.5} />
          </button>
        </div>
        <span className="gallery__stamp">
          <PhotoStamp date={photo.date} time={photo.time} />
        </span>
        <span className="gallery__count">
          <Expand size={14} strokeWidth={1.5} aria-hidden="true" />
          <Num>
            {index + 1} / {photos.length}
          </Num>
        </span>
      </div>
      <div className="gallery__thumbs">
        {photos.map((p, i) => (
          <button
            key={p.label}
            type="button"
            className={`gallery__thumb ${i === index ? 'gallery__thumb--active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={p.label}
          >
            <img src={p.src} alt="" />
          </button>
        ))}
      </div>
    </section>
  )
}
