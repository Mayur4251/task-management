import { useCallback, useEffect, useMemo, useState } from 'react'
import { Check, Plus, SlidersHorizontal } from 'lucide-react'
import { Suspense, lazy } from 'react'
import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'
import DashboardStats from './components/DashboardStats.jsx'
import TaskList from './components/TaskList.jsx'
import TaskModal from './components/TaskModal.jsx'
import KanbanBoard from './components/KanbanBoard.jsx'
import CalendarView from './components/CalendarView.jsx'
import Toast from './components/Toast.jsx'
import './App.css'

const TaskDistributionChart = lazy(() => import('./components/TaskDistributionChart.jsx'))
const STORAGE_KEY = 'task-management-tasks'
const THEME_KEY = 'task-management-theme'
const categories = ['Personal', 'Work', 'Study', 'Other']
const statusColors = ['#6366f1', '#f59e0b', '#10b981']
const statuses = ['Todo', 'In Progress', 'Completed']
const localDateKey = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
function readStoredTasks() {
  try {
    const storedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(storedTasks)
      ? storedTasks.map((task) => ({
          ...task,
          status: task.status || (task.completed ? 'Completed' : 'Todo'),
          priority: task.priority || 'Medium',
          category: task.category || 'Personal',
          description: task.description || '',
          dueDate: task.dueDate || '',
          completed: task.status === 'Completed' || task.completed === true,
        }))
      : []
  } catch {
    return []
  }
}

function App() {
  const [tasks, setTasks] = useState(readStoredTasks)
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light')
  const [section, setSection] = useState('dashboard')
  const [view, setView] = useState('list')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [priorityFilter, setPriorityFilter] = useState('All priorities')
  const [sortBy, setSortBy] = useState('dueDate')
  const [modalTask, setModalTask] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [toastId, setToastId] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const dismissToast = useCallback(() => setToast(''), [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  const notify = (message) => {
    setToast(message)
    setToastId((id) => id + 1)
  }
  const searchTasks = (value) => {
    setSearch(value)
    if (value) setSection('tasks')
  }
  const toggleTheme = () => {
    setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light')
  }

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.status === 'Completed').length
    const pending = tasks.filter((task) => task.status !== 'Completed').length
    const overdue = tasks.filter((task) => task.dueDate && task.dueDate < localDateKey(new Date()) && task.status !== 'Completed').length
    return {
      total: tasks.length,
      completed,
      pending,
      overdue,
      percentage: tasks.length ? Math.round((completed / tasks.length) * 100) : 0,
    }
  }, [tasks])

  const today = new Date()

  const filteredTasks = useMemo(() => {
    let result = tasks.filter((task) =>
      task.title.toLowerCase().includes(search.trim().toLowerCase()),
    )
    if (section === 'today') {
      const date = localDateKey(new Date())
      result = result.filter((task) => task.dueDate === date)
    } else if (section === 'upcoming') {
      const now = new Date()
      now.setHours(0, 0, 0, 0)
      result = result.filter(
        (task) =>
          task.dueDate &&
          new Date(`${task.dueDate}T00:00:00`) >= now &&
          task.status !== 'Completed',
      )
    } else if (section === 'completed') {
      result = result.filter((task) => task.status === 'Completed')
    } else if (categories.includes(section)) {
      result = result.filter((task) => task.category === section)
    }
    if (statusFilter !== 'All statuses') {
      result = result.filter((task) => task.status === statusFilter)
    }
    if (priorityFilter !== 'All priorities') {
      result = result.filter((task) => task.priority === priorityFilter)
    }
    const priorityRank = { High: 0, Medium: 1, Low: 2 }
    return result.sort((first, second) => {
      if (sortBy === 'priority') {
        return priorityRank[first.priority] - priorityRank[second.priority]
      }
      if (!first.dueDate && !second.dueDate) return 0
      if (!first.dueDate) return 1
      if (!second.dueDate) return -1
      return first.dueDate.localeCompare(second.dueDate)
    })
  }, [tasks, section, search, statusFilter, priorityFilter, sortBy])

  const saveTask = (taskData) => {
    if (modalTask) {
      setTasks((current) =>
        current.map((task) =>
          task.id === modalTask.id
            ? { ...task, ...taskData, completed: taskData.status === 'Completed' }
            : task,
        ),
      )
      notify('Task updated')
    } else {
      setTasks((current) => [
        {
          ...taskData,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          completed: taskData.status === 'Completed',
          createdAt: new Date().toISOString(),
        },
        ...current,
      ])
      notify('Task added')
    }
    setModalOpen(false)
    setModalTask(null)
  }

  const toggleTask = (taskId) => {
    const task = tasks.find((item) => item.id === taskId)
    if (!task) return
    const status = task.status === 'Completed' ? 'Todo' : 'Completed'
    notify(status === 'Completed' ? 'Task completed' : 'Task marked as pending')
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== taskId) return task
        return { ...task, status, completed: status === 'Completed' }
      }),
    )
  }

  const changeStatus = (taskId, status) => {
    notify(status === 'Completed' ? 'Task completed' : 'Task updated')
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId
          ? { ...task, status, completed: status === 'Completed' }
          : task,
      ),
    )
  }

  const deleteTask = (taskId) => {
    if (!window.confirm('Delete this task? This action cannot be undone.')) return
    setTasks((current) => current.filter((task) => task.id !== taskId))
    notify('Task deleted')
  }

  const openNewTask = () => {
    setModalTask(null)
    setModalOpen(true)
  }

  const openEditTask = (task) => {
    setModalTask(task)
    setModalOpen(true)
  }

  const chartData = statuses.map((status) => ({
    name: status,
    value: tasks.filter((task) => task.status === status).length,
  }))
  const recentTasks = [...tasks]
    .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
    .slice(0, 4)
  const upcomingTasks = tasks
    .filter((task) => task.dueDate && task.dueDate >= localDateKey(new Date()) && task.status !== 'Completed')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 4)

  const sectionTitles = {
    dashboard: 'Overview',
    tasks: 'My Tasks',
    today: 'Today',
    upcoming: 'Upcoming',
    completed: 'Completed',
    categories: 'Categories',
    settings: 'Settings',
    ...Object.fromEntries(categories.map((category) => [category, category])),
  }

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={sidebarOpen}
        section={section}
        onNavigate={(nextSection) => { setSection(nextSection); setSidebarOpen(false) }}
        tasks={tasks}
        onAddTask={openNewTask}
      />
      <div className="workspace">
        <Navbar
          search={search}
          onSearch={searchTasks}
          theme={theme}
          onToggleTheme={toggleTheme}
          onAddTask={openNewTask}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          onNotify={() => notify("You're all caught up")}
          section={section}
        />
        <main className="main-content">
          {section === 'settings' ? (
            <section className="settings-panel">
              <span className="eyebrow">PREFERENCES</span>
              <h1>Settings</h1>
              <p>Make your workspace feel like yours.</p>
              <div className="setting-row">
                <div>
                  <strong>Appearance</strong>
                  <p>Choose the look that works best for you.</p>
                </div>
                <button className="button button-secondary" onClick={toggleTheme}>
                  Switch to {theme === 'light' ? 'dark' : 'light'} mode
                </button>
              </div>
              <div className="setting-row">
                <div>
                  <strong>Task storage</strong>
                  <p>Your tasks are saved privately in this browser.</p>
                </div>
                <span className="storage-badge"><Check size={15} /> Local storage</span>
              </div>
            </section>
          ) : section === 'dashboard' ? (
            <>
              <header className="welcome-row">
                <div>
                  <span className="eyebrow">YOUR WORKSPACE</span>
                  <h1>Good {today.getHours() < 12 ? 'morning' : today.getHours() < 18 ? 'afternoon' : 'evening'} <span className="wave">✦</span></h1>
                  <p>Here’s what’s happening with your work today.</p>
                </div>
                <div className="date-chip">{today.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</div>
              </header>
              <DashboardStats stats={stats} />
              <section className="dashboard-grid">
                <div className="panel chart-panel">
                  <div className="panel-heading">
                    <div><h2>Task distribution</h2><p>A quick look at your progress</p></div>
                    <span className="panel-icon"><SlidersHorizontal size={17} /></span>
                  </div>
                  {tasks.length ? (
                    <div className="chart-content">
                      <Suspense fallback={<div className="chart-loading">Loading chart…</div>}>
                        <TaskDistributionChart chartData={chartData} statusColors={statusColors} percentage={stats.percentage} />
                      </Suspense>
                      <div className="chart-legend">
                        {chartData.map((item, index) => (
                          <div key={item.name}><span className="legend-dot" style={{ background: statusColors[index] }} />{item.name}<strong>{item.value}</strong></div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="chart-empty"><div className="empty-chart-mark">◌</div><strong>Your progress will show here</strong><span>Add a task to get started</span></div>
                  )}
                  <div className="progress-summary">
                    <div><span>Overall completion</span><strong>{stats.percentage}%</strong></div>
                    <div className="progress-track"><span style={{ width: `${stats.percentage}%` }} /></div>
                  </div>
                </div>
                <div className="panel upcoming-panel">
                  <div className="panel-heading">
                    <div><h2>Upcoming deadlines</h2><p>Keep an eye on what’s next</p></div>
                    <button className="text-button" onClick={() => setSection('upcoming')}>View all</button>
                  </div>
                  {upcomingTasks.length ? (
                    <ul className="deadline-list">
                      {upcomingTasks.map((task) => (
                        <li key={task.id}>
                          <span className="deadline-date">{new Date(`${task.dueDate}T00:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                          <div><strong>{task.title}</strong><span>{task.category} · {task.priority} priority</span></div>
                        </li>
                      ))}
                    </ul>
                  ) : <div className="compact-empty">No upcoming deadlines. You’re all caught up!</div>}
                </div>
                <div className="panel recent-panel">
                  <div className="panel-heading">
                    <div><h2>Recent tasks</h2><p>Your latest additions</p></div>
                    <button className="text-button" onClick={() => setSection('tasks')}>View all</button>
                  </div>
                  <TaskList tasks={recentTasks} onToggleTask={toggleTask} onDeleteTask={deleteTask} onEditTask={openEditTask} onCreateTask={openNewTask} compact />
                </div>
                <div className="quick-add-card">
                  <div className="quick-add-icon"><Plus size={19} /></div>
                  <h2>Make room for what matters</h2>
                  <p>Break your day into manageable tasks and keep your momentum going.</p>
                  <button className="button button-primary" onClick={openNewTask}>Create a task <Plus size={16} /></button>
                </div>
              </section>
            </>
          ) : (
            <>
              <header className="tasks-header">
                <div>
                  <span className="eyebrow">WORKSPACE / {sectionTitles[section]?.toUpperCase()}</span>
                  <h1>{sectionTitles[section] || 'My Tasks'}</h1>
                  <p>{filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'} to focus on</p>
                </div>
                <button className="button button-primary" onClick={openNewTask}><Plus size={17} /> Add task</button>
              </header>
              {section === 'categories' && (
                <div className="category-pills">
                  {categories.map((category) => (
                    <button key={category} className={section === category ? 'active' : ''} onClick={() => setSection(category)}>
                      {category}<span>{tasks.filter((task) => task.category === category).length}</span>
                    </button>
                  ))}
                </div>
              )}
              <div className="task-toolbar">
                <div className="filter-controls">
                  <label><span className="sr-only">Filter by status</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option>All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label>
                  <label><span className="sr-only">Filter by priority</span><select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}><option>All priorities</option>{['High', 'Medium', 'Low'].map((priority) => <option key={priority}>{priority}</option>)}</select></label>
                  <label><span className="sr-only">Sort tasks</span><select value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option value="dueDate">Due date</option><option value="priority">Priority</option></select></label>
                </div>
                <div className="view-switcher" role="tablist" aria-label="Task view">
                  {['list', 'board', 'calendar'].map((option) => <button key={option} role="tab" aria-selected={view === option} className={view === option ? 'selected' : ''} onClick={() => setView(option)}>{option[0].toUpperCase() + option.slice(1)}</button>)}
                </div>
              </div>
              {view === 'board' ? (
                <KanbanBoard tasks={filteredTasks} onStatusChange={changeStatus} onEdit={openEditTask} onDelete={deleteTask} />
              ) : view === 'calendar' ? (
                <CalendarView tasks={filteredTasks} onEdit={openEditTask} />
              ) : (
                <TaskList tasks={filteredTasks} onToggleTask={toggleTask} onDeleteTask={deleteTask} onEditTask={openEditTask} onCreateTask={openNewTask} />
              )}
            </>
          )}
        </main>
      </div>
      {modalOpen && <TaskModal task={modalTask} onSave={saveTask} onClose={() => { setModalOpen(false); setModalTask(null) }} />}
      <Toast key={toastId} message={toast} onDismiss={dismissToast} />
      {sidebarOpen && <button className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} aria-label="Close navigation" />}
    </div>
  )
}

export default App
