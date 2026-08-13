import { AlertTriangle, SearchX, Inbox } from 'lucide-react';
import './state-message.css';

const ICONS = {
  empty: Inbox,
  error: AlertTriangle,
  'no-results': SearchX,
};

export default function StateMessage({ type = 'empty', title, body, action }) {
  const Icon = ICONS[type] || Inbox;
  return (
    <div className={`state-message state-message--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <Icon size={32} strokeWidth={1.5} aria-hidden="true" />
      <h3 className="state-message__title">{title}</h3>
      {body && <p className="state-message__body">{body}</p>}
      {action}
    </div>
  );
}
