
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  ChartNoAxesCombined,
  Settings,
  X,
  Sparkles,
  CircleHelp,
  ChevronDown,
  Check,
  Command
} from 'lucide-react'

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/users', label: 'Customers', icon: Users },
  { to: '/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/analytics', label: 'Analytics', icon: ChartNoAxesCombined },
  { to: '/ai', label: 'AI Studio', icon: Sparkles, featured: true },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({ open, onClose }) {
  const [workspaceOpen, setWorkspaceOpen] = useState(false)

  return (
    <>
      {open && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="sidebar-scrim"
        />
      )}

      <aside className={`app-sidebar ${open ? 'sidebar-open' : ''} premium-sidebar`}>

        <div className="premium-brand-row">
          <div className="premium-brand">
            <div className="premium-brand-mark">
              <Command size={21} strokeWidth={2.5} />
            </div>

            <div className="premium-brand-copy">
              <p>ADMIN<span>FLOW</span></p>
              <small>MANAGEMENT PLATFORM</small>
            </div>
          </div>

          <button
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        <div className="premium-workspace-wrap">
          <button
            type="button"
            onClick={() => setWorkspaceOpen(!workspaceOpen)}
            aria-expanded={workspaceOpen}
            className="premium-workspace"
          >
            <div className="premium-workspace-avatar">A</div>

            <div className="premium-workspace-copy">
              <small>WORKSPACE</small>
              <b>Admin workspace</b>
            </div>

            <ChevronDown
              size={16}
              className={workspaceOpen ? 'workspace-chevron rotated' : 'workspace-chevron'}
            />
          </button>

          {workspaceOpen && (
            <div className="premium-workspace-dropdown">
              <p>YOUR WORKSPACES</p>

              <button
                type="button"
                onClick={() => setWorkspaceOpen(false)}
              >
                <div className="premium-workspace-avatar">A</div>

                <span>
                  <b>Admin workspace</b>
                  <small>Free plan</small>
                </span>

                <Check size={16} />
              </button>
            </div>
          )}
        </div>

        <div className="premium-nav-section">
          <p className="premium-nav-label">MENU</p>

          <nav className="premium-nav-links">
            {links.map(({ to, label, icon: Icon, end, featured }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={onClose}
                className={({ isActive }) =>
                  `premium-nav-link ${isActive ? 'active' : ''} ${featured ? 'premium-ai-link' : ''}`
                }
              >
                <Icon size={19} strokeWidth={1.9} />

                <span>{label}</span>

                {featured && (
                  <span className="premium-ai-badge">AI</span>
                )}

                {featured && (
                  <Sparkles className="premium-ai-sparkle" size={14} />
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="premium-sidebar-bottom">

          <div className="premium-help-card">
            <div className="premium-help-icon">
              <CircleHelp size={19} />
            </div>

            <div>
              <b>Need a hand?</b>
              <small>We're here to help</small>
            </div>

            <span className="premium-help-arrow">↗</span>
          </div>

          <div className="premium-profile">
            <div className="premium-profile-avatar">AD</div>

            <div className="premium-profile-copy">
              <b>Admin</b>
              <small>Workspace owner</small>
            </div>

            <span className="premium-profile-dots">•••</span>
          </div>

        </div>
      </aside>
    </>
  )
}
