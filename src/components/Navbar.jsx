import { Bell, Command, Menu, Moon, Plus, Search, Sun } from 'lucide-react'
import { useEffect, useRef } from 'react'

function Navbar({ search, onSearch, theme, onToggleTheme, onAddTask, onMenuClick, onNotify }) {
  const searchInput = useRef(null)

  useEffect(() => {
    const handleShortcut = (event) => {
      if (!(event.metaKey || event.ctrlKey)) return
      if (event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchInput.current?.focus()
      }
      if (event.key.toLowerCase() === 'n') {
        event.preventDefault()
        onAddTask()
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [onAddTask])

  return (
    <header className="topbar">
      <button className="mobile-menu icon-button" aria-label="Open navigation" onClick={onMenuClick}>
        <Menu size={19} />
      </button>
      <div className="topbar-search">
        <Search size={17} />
        <input
          ref={searchInput}
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search tasks..."
          aria-label="Search tasks"
        />
        <span className="shortcut"><Command size={12} /> K</span>
      </div>
      <div className="topbar-actions">
        <button className="icon-button" aria-label="Notifications" title="No new notifications" onClick={onNotify}>
          <Bell size={18} />
          <i className="notification-dot" />
        </button>
        <button className="icon-button theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <span className="topbar-divider" />
        <button className="button button-primary topbar-add" onClick={onAddTask}><Plus size={16} /> New task</button>
        <div className="avatar" title="Your workspace">K</div>
      </div>
    </header>
  )
}

export default Navbar
