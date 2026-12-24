import { BadgeCheck, Camera, Clock, Lock, Mail, ShieldCheck } from 'lucide-react'
import { SectionHead } from '../../components/SectionHead/SectionHead'
import { Reveal } from '../../components/Reveal/Reveal'
import PhotoStamp from '../../components/PhotoStamp/PhotoStamp'
import { photos } from '../../data/listings'
import { verifySteps } from '../../data/site'
import './Verification.css'

const icons = [Mail, Camera, Clock, Lock]

/* How a listing gets verified — the credibility section */
export function Verification() {
  return (
    <section className="lp-section lp-verify" id="verify">
      <div className="wrap">
        <SectionHead
          eyebrow="איך מאמתים מודעה"
          title={<>אמון שבודקים,<br />לא אמון שמבטיחים</>}
          side="ארבע בדיקות פשוטות לפני שמודעה עולה לאוויר. אנחנו כותבים בדיוק מה נבדק, ולא מבטיחים מה שלא בדקנו."
        />
        <div className="verify-grid">
          <Reveal className="verify-photo">
            <img src={photos.classic} alt="סלון בדירה שצולמה באפליקציה" loading="lazy" />
            <PhotoStamp date="02.12" time="10:43" />
            <div className="verify-float">
              <div className="row-between"><b>ביאליק 12</b><span className="tag tag--success"><BadgeCheck size={13} /> מאומתת</span></div>
              <ul>
                {['מייל המפרסם אומת', 'וידאו + 3 תמונות מהמקום', 'תאריך צילום: 02.12.2026', 'כתובת נעולה עד קביעה'].map((t) => (
                  <li key={t}><ShieldCheck size={14} /> {t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <ol className="verify-steps">
            {verifySteps.map((s, i) => {
              const Icon = icons[i]
              return (
                <Reveal as="li" key={s.title} delay={i * 80}>
                  <span className="vs-icon"><Icon size={18} /></span>
                  <div><h3>{s.title}</h3><p>{s.text}</p></div>
                </Reveal>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
