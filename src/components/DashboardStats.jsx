import { AlertCircle, ArrowUpRight, CheckCircle2, CircleDashed, ListTodo } from 'lucide-react'

const cards = [
  { key: 'total', label: 'Total tasks', icon: ListTodo, color: 'indigo', note: 'Across all categories' },
  { key: 'completed', label: 'Completed', icon: CheckCircle2, color: 'green', note: 'Nice work so far' },
  { key: 'pending', label: 'Pending', icon: CircleDashed, color: 'orange', note: 'Keep the momentum' },
  { key: 'overdue', label: 'Overdue', icon: AlertCircle, color: 'red', note: 'Needs your attention' },
]

function DashboardStats({ stats }) {
  return (
    <section className="stats-grid" aria-label="Task statistics">
      {cards.map(({ key, label, icon: Icon, color, note }) => (
        <article className="stat-card" key={key}>
          <div className="stat-card-top">
            <span className={`stat-icon ${color}`}><Icon size={18} strokeWidth={1.9} /></span>
            <span className="stat-trend"><ArrowUpRight size={14} /></span>
          </div>
          <span className="stat-label">{label}</span>
          <div className="stat-value">{stats[key]}<span className={`stat-note ${color}`}>{note}</span></div>
        </article>
      ))}
    </section>
  )
}

export default DashboardStats
