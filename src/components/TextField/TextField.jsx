import { CircleAlert } from 'lucide-react'
import './TextField.css'

/* Label above, optional hint and error (text + icon, never color only). */
export default function TextField({ label, id, hint, error, multiline = false, dir, ...rest }) {
  const Field = multiline ? 'textarea' : 'input'
  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <Field
        id={id}
        dir={dir}
        className={`field__input ${multiline ? 'field__input--multi' : ''} ${error ? 'field__input--error' : ''}`}
        aria-invalid={Boolean(error)}
        {...rest}
      />
      {error && (
        <p className="field__error">
          <CircleAlert size={16} strokeWidth={1.5} aria-hidden="true" />
          {error}
        </p>
      )}
      {hint && <p className="field__hint">{hint}</p>}
    </div>
  )
}
