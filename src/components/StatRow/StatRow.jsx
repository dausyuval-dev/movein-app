import Num from '../Num/Num'
import './StatRow.css'

/* Three figures side by side on one white card. No icons, no charts. */
export default function StatRow({ stats }) {
  return (
    <div className="stat-row">
      {stats.map((s) => (
        <div key={s.label} className="stat-row__item">
          <span className="stat-row__value">
            <Num>{s.value}</Num>
          </span>
          <span className="stat-row__label">{s.label}</span>
          {s.note && <span className="stat-row__note">{s.note}</span>}
        </div>
      ))}
    </div>
  )
}
