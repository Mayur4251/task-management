import { useEffect, useState } from 'react'
import { CalendarDays, Check, X } from 'lucide-react'

const initialForm = {
  title: '',
  description: '',
  priority: 'Medium',
  status: 'Todo',
  category: 'Personal',
  dueDate: '',
}

function TaskModal({ task, onSave, onClose }) {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

  useEffect(() => {
    if (task) {
      setForm({
        ...initialForm,
        title: task.title,
        description: task.description || '',
        priority: task.priority || 'Medium',
        status: task.status || 'Todo',
        category: task.category || 'Personal',
        dueDate: task.dueDate || '',
      })
    }
  }, [task])

  const update = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    if (error) setError('')
  }

  const submit = (event) => {
    event.preventDefault()
    const title = form.title.trim()
    if (!title) {
      setError('Please enter a task title.')
      return
    }
    if (title.length > 100) {
      setError('Keep the title under 100 characters.')
      return
    }
    onSave({ ...form, title, description: form.description.trim() })
  }

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="task-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading">
          <div><span className="eyebrow">{task ? 'UPDATE YOUR WORK' : 'MAKE IT HAPPEN'}</span><h2 id="modal-title">{task ? 'Edit task' : 'Create a task'}</h2><p>Capture the details and keep moving forward.</p></div>
          <button className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={19} /></button>
        </div>
        <form onSubmit={submit} noValidate>
          <label className="form-field">
            <span>Task title <b>*</b></span>
            <input autoFocus name="title" value={form.title} onChange={update} placeholder="e.g. Prepare project proposal" maxLength={100} />
          </label>
          <label className="form-field">
            <span>Description <small>Optional</small></span>
            <textarea name="description" value={form.description} onChange={update} placeholder="Add a few details to help you get started..." rows={3} />
          </label>
          <div className="form-row">
            <label className="form-field"><span>Priority</span><select name="priority" value={form.priority} onChange={update}>{['Low', 'Medium', 'High'].map((value) => <option key={value}>{value}</option>)}</select></label>
            <label className="form-field"><span>Status</span><select name="status" value={form.status} onChange={update}>{['Todo', 'In Progress', 'Completed'].map((value) => <option key={value}>{value}</option>)}</select></label>
          </div>
          <div className="form-row">
            <label className="form-field"><span>Category</span><select name="category" value={form.category} onChange={update}>{['Personal', 'Work', 'Study', 'Other'].map((value) => <option key={value}>{value}</option>)}</select></label>
            <label className="form-field"><span>Due date <CalendarDays size={14} /></span><input type="date" name="dueDate" value={form.dueDate} onChange={update} /></label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="modal-actions">
            <button type="button" className="button button-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="button button-primary"><Check size={16} />{task ? 'Save changes' : 'Create task'}</button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default TaskModal
