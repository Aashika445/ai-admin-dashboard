import { Bell, Menu, Search, ChevronDown, Command } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Topbar({ onMenu }) {
  const { user, logout } = useAuth()
  const initial = user?.name?.[0]?.toUpperCase() || 'A'
  return <header className="topbar">
    <div className="topbar-left">
      <button onClick={onMenu} className="mobile-menu" aria-label="Open navigation"><Menu size={20}/></button>
      <div className="breadcrumb"><span>Workspace</span><b>/</b><strong>Overview</strong></div>
    </div>
    <div className="topbar-right">
      <button className="top-search" aria-label="Search"><Search size={16}/><span>Search anything...</span><kbd><Command size={11}/> K</kbd></button>
      <button className="icon-button notification-button" aria-label="Notifications"><Bell size={18}/><i/></button>
      <div className="top-divider"/>
      <div className="account-menu"><div className="account-avatar">{initial}</div><div className="account-text"><b>{user?.name || 'Admin'}</b><small>{user?.email || 'Workspace admin'}</small></div><ChevronDown size={15} className="account-chevron"/></div>
      <button onClick={logout} className="logout-link">Log out</button>
    </div>
  </header>
}
