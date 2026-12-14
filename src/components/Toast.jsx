import { CheckCircle2 } from 'lucide-react'
import { useEffect } from 'react'

function Toast({ message, onDismiss }) {
  useEffect(() => {
    if (!message) return undefined
    const timeoutId = window.setTimeout(onDismiss, 2800)
    return () => window.clearTimeout(timeoutId)
  }, [message, onDismiss])

  if (!message) return null
  return <div className="toast-message" role="status"><CheckCircle2 size={18} /><span>{message}</span></div>
}

export default Toast
