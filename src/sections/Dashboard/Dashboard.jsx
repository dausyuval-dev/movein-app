import { useState } from 'react'
import { Check, MessageCircle } from 'lucide-react'
import { SectionHead } from '../../components/SectionHead/SectionHead'
import { Reveal, useSeen } from '../../components/Reveal/Reveal'
import LogoIcon from '../../components/LogoIcon/LogoIcon'
import Num from '../../components/Num/Num'
import './Dashboard.css'

const tabs = [
  ['רואים הכול בזמן אמת', 'צפיות, פניות ומי נרשם, מתעדכן בכל רגע.'],
  ['מסננים לפי התאמה', 'רק מי שעונה על השאלות שבחרתם מגיע לרשימה.'],
  ['עונים פעם אחת', 'שאלה שנענתה מופיעה לכל המתעניינים הבאים.'],
  ['מוסיפים עוד דירה', 'כל הדירות באותו לוח, וכל פרסום בחינם.'],
]
const bars = [8, 12, 9, 15, 18, 14, 23]

export function Dashboard() {
  const [tab, setTab] = useState(0)
  const [ref, seen] = useSeen(0.25)
  return (
    <section className="lp-section" id="dashboard">
      <div className="wrap">
        <SectionHead center eyebrow="לבעלי דירות" title={<>כל המתעניינים בלוח אחד.<br />בלי אקסל ובלי וואטסאפ</>} />
        <Reveal className="dash-frame">
          <div className="lp-dash" ref={ref}>
            <div className="dash-head">
              <span className="dash-title"><LogoIcon size={20} /> הדירות שלי</span>
              <span className="live-dot">מתעדכן</span>
            </div>
            <div className="dash-grid">
              <div className="dcard">
                <span className="muted xsmall">צפיות במודעה</span>
                <b className="dnum"><Num>23</Num></b>
                <div className={`mini-bars ${seen ? 'grow' : ''}`}>
                  {bars.map((h, i) => <i key={i} style={{ height: `${h * 3}px`, transitionDelay: `${i * 60}ms` }} />)}
                </div>
                <span className="xsmall muted">7 ימים אחרונים</span>
              </div>
              <div className="dcard">
                <span className="muted xsmall">פניות</span>
                <b className="dnum"><Num>19</Num> <span className="tag tag--success">+5</span></b>
                <svg viewBox="0 0 200 60" className="spark" aria-hidden="true">
                  <path className={seen ? 'draw' : ''} pathLength="1" d="M0 50 L30 44 L60 46 L90 30 L120 34 L150 18 L200 10" />
                </svg>
                <span className="xsmall muted">מלוחות מודעות ומשיתוף ישיר</span>
              </div>
              <div className="dcard">
                <span className="muted xsmall">התאמה</span>
                <div className="donut-row">
                  <svg viewBox="0 0 42 42" className="donut" aria-label="74% מתאימים">
                    <circle cx="21" cy="21" r="15.9" className="donut-bg" />
                    <circle cx="21" cy="21" r="15.9" className="donut-arc" strokeDasharray={seen ? '74 26' : '0 100'} strokeDashoffset="25" />
                    <text x="21" y="24" textAnchor="middle">74%</text>
                  </svg>
                  <ul className="legend">
                    <li><i className="dot on" /> מתאימים <Num>14</Num></li>
                    <li><i className="dot" /> לא מתאימים <Num>5</Num></li>
                  </ul>
                </div>
              </div>
              <div className="dcard wide2">
                <div className="row-between"><span className="muted xsmall">צפייה קבוצתית · יום ה׳ <Num>17.12 · 18:00</Num></span><b><Num>6/10</Num></b></div>
                <div className="seats">{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < 6 ? 'taken' : ''} />)}</div>
                {[['מאיה ל.', 'סטודנטית'], ['דניאל כ.', 'זוג'], ['יואב ר.', 'עובד הייטק']].map(([n, d]) => (
                  <div key={n} className="person">
                    <span className="avatar">{n[0]}</span>
                    <div><b className="small">{n}</b><p className="muted xsmall">{d}</p></div>
                    <span className="tag tag--success"><Check size={11} /> מתאים</span>
                  </div>
                ))}
              </div>
              <div className="dcard">
                <span className="muted xsmall">שאלות שהבוט לא ענה</span>
                <b className="dnum"><Num>2</Num></b>
                <div className="q-mini"><MessageCircle size={13} /> אפשר להכניס מכונת כביסה?</div>
                <div className="q-mini"><MessageCircle size={13} /> ועד הבית כולל ניקיון?</div>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="dash-tabs" role="tablist" aria-label="יכולות הלוח">
          {tabs.map(([t, d], i) => (
            <button key={t} role="tab" aria-selected={tab === i} className={tab === i ? 'on' : ''} onClick={() => setTab(i)}>
              <b>{t}</b><span>{d}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
