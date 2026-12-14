import { CalendarDays, Pencil, Trash2 } from 'lucide-react'

const columns = ['Todo', 'In Progress', 'Completed']

function KanbanBoard({ tasks, onStatusChange, onEdit, onDelete }) {
  return (
    <div className="kanban-board">
      {columns.map((status) => {
        const columnTasks = tasks.filter((task) => task.status === status)
        return (
          <section className={`kanban-column column-${status.toLowerCase().replace(' ', '-')}`} key={status}>
            <header><span className="column-indicator" /><h2>{status}</h2><span className="column-count">{columnTasks.length}</span></header>
            <div className="kanban-cards">
              {columnTasks.map((task) => (
                <article className="kanban-card" key={task.id}>
                  <div className="kanban-card-top"><span className={`priority-pill ${task.priority.toLowerCase()}`}>{task.priority}</span><button className="kanban-icon" onClick={() => onEdit(task)} aria-label="Edit task"><Pencil size={14} /></button></div>
                  <h3>{task.title}</h3>
                  {task.description && <p>{task.description}</p>}
                  <div className="kanban-card-meta"><span className="category-pill">{task.category}</span>{task.dueDate && <span><CalendarDays size={13} />{new Date(`${task.dueDate}T00:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>}</div>
                  <div className="kanban-card-footer">
                    <select aria-label={`Change status for ${task.title}`} value={status} onChange={(event) => onStatusChange(task.id, event.target.value)}>{columns.map((column) => <option key={column}>{column}</option>)}</select>
                    <button className="kanban-icon delete-action" onClick={() => onDelete(task.id)} aria-label="Delete task"><Trash2 size={14} /></button>
                  </div>
                </article>
              ))}
              {!columnTasks.length && <div className="column-empty">No tasks here</div>}
            </div>
          </section>
        )
      })}
    </div>
  )
}

export default KanbanBoard
