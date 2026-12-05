
import { Bell, Menu, Search, ChevronDown, Command, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Topbar({ onMenu, searchQuery = '', onSearchChange }) {
  const { user, logout } = useAuth()
  const initial = user?.name?.[0]?.toUpperCase() || 'A'

  return (
    <header className="topbar premium-topbar">

      <div className="topbar-left premium-topbar-left">
        <button
          onClick={onMenu}
          className="mobile-menu"
          aria-label="Open navigation"
        >
          <Menu size={21} />
        </button>

        <div className="breadcrumb premium-breadcrumb">
          <span>Workspace</span>
          <b>/</b>
          <strong>Overview</strong>
        </div>
      </div>

      <div className="topbar-right premium-topbar-right">

        <div className="top-search premium-search">
          <Search size={17} />

          <input
            type="text"
            value={searchQuery}
            onChange={e => onSearchChange?.(e.target.value)}
            placeholder="Search anything..."
            aria-label="Search current page"
            autoComplete="off"
          />

          <kbd>
            <Command size={11} />
            K
          </kbd>
        </div>

        <button
          className="icon-button notification-button premium-notification"
          aria-label="Notifications"
          type="button"
        >
          <Bell size={19} />
          <i />
        </button>

        <div className="top-divider premium-divider" />

        <div className="account-menu premium-account">
          <div className="account-avatar premium-account-avatar">
            {initial}
          </div>

          <div className="account-text premium-account-text">
            <b>{user?.name || 'Admin'}</b>
            <small>{user?.email || 'Workspace admin'}</small>
          </div>

          <ChevronDown size={16} className="account-chevron" />
        </div>

        <button
          onClick={logout}
          className="logout-link premium-logout"
          type="button"
        >
          <LogOut size={15} />
          <span>Log out</span>
        </button>

      </div>
    </header>
  )
}
