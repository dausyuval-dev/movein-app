import { FileText, Send } from 'lucide-react'
import logoIcon from '../../assets/img/logo-icon.svg'
import './ChatBubble.css'

/* User bubble = primary, bot bubble = white with hairline + logo and a source chip. */
export default function ChatBubble({ message }) {
  const isBot = message.from === 'bot'
  const SourceIcon = message.source?.startsWith('הועבר') ? Send : FileText
  return (
    <div className={`chat-bubble chat-bubble--${message.from}`}>
      {isBot && <img src={logoIcon} alt="" className="chat-bubble__avatar" />}
      <div className="chat-bubble__body">
        <p>{message.text}</p>
        {message.source && (
          <span className="chat-bubble__source">
            <SourceIcon size={14} strokeWidth={1.5} aria-hidden="true" />
            {message.source}
          </span>
        )}
      </div>
    </div>
  )
}
