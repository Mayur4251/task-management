import {
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  LayoutDashboard,
  ListTodo,
  Plus,
  Settings,
  Sparkles,
  Tag,
  Target,
  Timer,
} from 'lucide-react'

const mainLinks = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'tasks', label: 'My Tasks', icon: ListTodo },
  { id: 'today', label: 'Today', icon: CalendarDays },
  { id: 'upcoming', label: 'Upcoming', icon: Timer },
  { id: 'completed', label: 'Completed', icon: CheckCircle2 },
]
const categoryColors = ['violet', 'blue', 'orange', 'green']

function Sidebar({ section, onNavigate, tasks, onAddTask, isOpen }) {
  const activeCount = tasks.filter((task) => task.status !== 'Completed').length
  const categoryCounts = ['Personal', 'Work', 'Study', 'Other'].map((category) => ({
    category,
    count: tasks.filter((task) => task.category === category).length,
  }))

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
      <button className="brand" onClick={() => onNavigate('dashboard')}>
        <span className="brand-mark"><Sparkles size={18} /></span>
        <span>Taskflow<span className="brand-period">.</span></span>
      </button>
      <div className="workspace-picker">
        <span className="workspace-mark">W</span>
        <span className="workspace-name"><strong>Workspace</strong><small>Personal space</small></span>
        <ChevronDown size={15} />
      </div>
      <button className="sidebar-create" onClick={onAddTask}><Plus size={16} /> Create a task <span>⌘ N</span></button>
      <div className="sidebar-label">WORKSPACE</div>
      <nav className="side-nav" aria-label="Main navigation">
        {mainLinks.map(({ id, label, icon: Icon }) => (
          <button key={id} className={section === id ? 'side-link active' : 'side-link'} onClick={() => onNavigate(id)}>
            <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
            {id === 'tasks' && activeCount > 0 && <span className="nav-count">{activeCount}</span>}
          </button>
        ))}
      </nav>
      <div className="sidebar-category-heading">
        <span className="sidebar-label">CATEGORIES</span>
        <button aria-label="Add category" onClick={() => onNavigate('categories')}><Plus size={15} /></button>
      </div>
      <nav className="side-nav categories-nav" aria-label="Categories">
        {categoryCounts.map(({ category, count }, index) => (
          <button key={category} className={section === category ? 'side-link active' : 'side-link'} onClick={() => onNavigate(category)}>
            <span className={`category-dot ${categoryColors[index]}`} /><span>{category}</span>
            {count > 0 && <span className="nav-count">{count}</span>}
          </button>
        ))}
        <button className={section === 'categories' ? 'side-link active' : 'side-link'} onClick={() => onNavigate('categories')}>
          <Tag size={16} strokeWidth={1.8} /><span>All categories</span>
        </button>
      </nav>
      <div className="sidebar-spacer" />
      <div className="focus-card">
        <span className="focus-icon"><Target size={17} /></span>
        <strong>Stay in your flow</strong>
        <p>Small steps add up to big things.</p>
        <div className="focus-progress"><span style={{ width: `${tasks.length ? Math.round((tasks.filter((task) => task.status === 'Completed').length / tasks.length) * 100) : 0}%` }} /></div>
        <small>{tasks.filter((task) => task.status === 'Completed').length} of {tasks.length} tasks complete</small>
      </div>
      <nav className="side-nav bottom-nav">
        <button className={section === 'settings' ? 'side-link active' : 'side-link'} onClick={() => onNavigate('settings')}><Settings size={17} /><span>Settings</span></button>
        <button className="side-link" onClick={() => window.alert('Tip: Add due dates and priorities to plan your week.')}><CircleHelp size={17} /><span>Help & support</span></button>
      </nav>
      <div className="sidebar-user">
        <div className="avatar user-avatar">K</div>
        <div><strong>My account</strong><small>Free plan</small></div>
        <ChevronDown size={15} />
      </div>
    </aside>
  )
}

export default Sidebar
