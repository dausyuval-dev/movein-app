import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import Button from '../Button/Button'

/* Copies the public listing link and confirms it in the button itself. */
export default function CopyButton({ text, children = 'העתקה', ...rest }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopied(true)
  }
  return (
    <Button size="small" icon={copied ? Check : Copy} onClick={copy} {...rest}>
      <span aria-live="polite">{copied ? 'הועתק' : children}</span>
    </Button>
  )
}
