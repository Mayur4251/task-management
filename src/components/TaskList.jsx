import { FileText, Plus } from 'lucide-react'
import TaskItem from './TaskItem.jsx'

function TaskList({ tasks, onToggleTask, onDeleteTask, onEditTask, onCreateTask, compact = false }) {
  if (!tasks.length) {
    return (
      <div className={compact ? 'empty-state compact' : 'empty-state'}>
        <span className="empty-icon"><FileText size={22} /></span>
        <strong>{compact ? 'Nothing recent just yet' : 'Nothing on your list'}</strong>
        <p>{compact ? 'Your latest tasks will appear here.' : 'A clear space is a great place to start. Add a task to get moving.'}</p>
        {!compact && <button className="text-button" onClick={onCreateTask}><Plus size={15} /> Create your first task</button>}
      </div>
    )
  }
  return (
    <ul className={compact ? 'task-list compact-list' : 'task-list'}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggleTask} onDelete={onDeleteTask} onEdit={onEditTask} compact={compact} />
      ))}
    </ul>
  )
}

export default TaskList
