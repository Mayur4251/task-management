import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

function CalendarView({ tasks, onEdit }) {
  const [month, setMonth] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay()
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, index) => index + 1)]
  while (cells.length % 7) cells.push(null)
  const dateKey = (day) => `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

  return (
    <section className="calendar-panel">
      <header className="calendar-heading">
        <div><h2>{month.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</h2><p>Plan your time with a clear view of what’s due.</p></div>
        <div className="calendar-controls">
          <button className="icon-button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} aria-label="Previous month"><ChevronLeft size={18} /></button>
          <button className="button button-secondary today-button" onClick={() => { const now = new Date(); setMonth(new Date(now.getFullYear(), now.getMonth(), 1)) }}>Today</button>
          <button className="icon-button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} aria-label="Next month"><ChevronRight size={18} /></button>
        </div>
      </header>
      <div className="calendar-grid">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <div className="calendar-weekday" key={day}>{day}</div>)}
        {cells.map((day, index) => {
          const dateTasks = day ? tasks.filter((task) => task.dueDate === dateKey(day)) : []
          const isToday = day && new Date().toDateString() === new Date(month.getFullYear(), month.getMonth(), day).toDateString()
          return <div key={`${day || 'blank'}-${index}`} className={`calendar-cell ${day ? '' : 'outside'} ${isToday ? 'is-today' : ''}`}>
            {day && <><span className="calendar-day-number">{day}</span><div className="calendar-day-tasks">{dateTasks.slice(0, 3).map((task) => <button key={task.id} className={`calendar-task ${task.status === 'Completed' ? 'done' : ''}`} onClick={() => onEdit(task)} title={task.title}>{task.title}</button>)}{dateTasks.length > 3 && <span className="more-tasks">+{dateTasks.length - 3} more</span>}</div></>}
          </div>
        })}
      </div>
      {!tasks.some((task) => task.dueDate) && <div className="calendar-hint">Add a due date to a task and it will appear on your calendar.</div>}
    </section>
  )
}

export default CalendarView
