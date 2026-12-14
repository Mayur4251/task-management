import { CalendarDays, Check, MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'

function TaskItem({ task, onToggle, onDelete, onEdit, compact = false }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const dueLabel = task.dueDate
    ? new Date(`${task.dueDate}T00:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    : 'No due date'
  return (
    <li className={task.status === 'Completed' ? 'task-item is-complete' : 'task-item'}>
      <button className={`task-check ${task.status === 'Completed' ? 'checked' : ''}`} onClick={() => onToggle(task.id)} aria-label={task.status === 'Completed' ? 'Mark task pending' : 'Complete task'}>
        {task.status === 'Completed' && <Check size={13} />}
      </button>
      <div className="task-main" onDoubleClick={() => onEdit?.(task)}>
        <strong className="task-title">{task.title}</strong>
        {!compact && task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={`priority-pill ${task.priority.toLowerCase()}`}>{task.priority}</span>
          <span className="category-pill">{task.category}</span>
          {task.dueDate && <span className="task-due"><CalendarDays size={13} />{dueLabel}</span>}
        </div>
      </div>
      <span className={`status-pill status-${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span>
      <div className="task-menu-wrap">
        <button className="icon-button task-menu-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Task actions"><MoreHorizontal size={19} /></button>
        {menuOpen && <div className="task-menu">
          <button onClick={() => { onEdit?.(task); setMenuOpen(false) }}><Pencil size={14} /> Edit task</button>
          <button className="delete-action" onClick={() => { onDelete(task.id); setMenuOpen(false) }}><Trash2 size={14} /> Delete task</button>
        </div>}
      </div>
    </li>
  )
}

export default TaskItem
