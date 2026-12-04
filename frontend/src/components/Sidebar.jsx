import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, ShoppingBag, ChartNoAxesCombined, Settings, X, Sparkles, CircleHelp } from 'lucide-react'

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/users', label: 'Customers', icon: Users },
  { to: '/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/analytics', label: 'Analytics', icon: ChartNoAxesCombined },
  { to: '/ai', label: 'AI Studio', icon: Sparkles, featured: true },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({ open, onClose }) {
  return <>
    {open && <button aria-label="Close navigation" onClick={onClose} className="sidebar-scrim" />}
    <aside className={`app-sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand-row">
        <div className="brand-mark"><Sparkles size={19}/></div>
        <div><p className="brand-name">NOVA<span>FLOW</span></p><p className="brand-caption">INTELLIGENCE SUITE</p></div>
        <button className="sidebar-close" onClick={onClose} aria-label="Close menu"><X size={19}/></button>
      </div>
      <div className="workspace-switch"><div className="workspace-avatar">A</div><div className="workspace-copy"><b>Acme workspace</b><small>Free plan</small></div><span className="workspace-dots">•••</span></div>
      <p className="nav-label">WORKSPACE</p>
      <nav className="nav-links">
        {links.map(({ to, label, icon: Icon, end, featured }) => <NavLink key={to} to={to} end={end} onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''} ${featured ? 'ai-nav-link' : ''}`}><Icon size={18}/><span>{label}</span>{featured && <span className="nav-new">AI</span>}</NavLink>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-help"><div className="help-icon"><CircleHelp size={17}/></div><div><b>Need a hand?</b><small>Visit our help center</small></div></div>
        <div className="sidebar-profile"><div className="profile-avatar">NF</div><div className="profile-copy"><b>NovaFlow Admin</b><small>Workspace owner</small></div><span className="profile-menu">•••</span></div>
      </div>
    </aside>
  </>
}
