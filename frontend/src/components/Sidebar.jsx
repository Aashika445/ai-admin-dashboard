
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
  Check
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

      <aside className={`app-sidebar ${open ? 'sidebar-open' : ''}`}>

        {/* Brand and workspace dropdown */}
        <div className="brand-row" style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => setWorkspaceOpen(!workspaceOpen)}
            aria-expanded={workspaceOpen}
            className="brand-trigger"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              flex: 1,
              padding: 0,
              border: 0,
              background: 'transparent',
              textAlign: 'left',
              cursor: 'pointer'
            }}
          >
            <div className="brand-mark">
              <LayoutDashboard size={22} />
            </div>

            <div>
              <p className="brand-name">ADMIN</p>
              <p className="brand-caption">WORKSPACE MANAGEMENT</p>
            </div>

            <ChevronDown
              size={16}
              style={{
                marginLeft: 'auto',
                transform: workspaceOpen ? 'rotate(180deg)' : 'rotate(0)',
                transition: 'transform 0.2s'
              }}
            />
          </button>

          <button
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>

          {workspaceOpen && (
            <div
              className="workspace-dropdown"
              style={{
                position: 'absolute',
                top: 'calc(100% + 12px)',
                left: 0,
                right: 0,
                zIndex: 50,
                padding: '12px',
                borderRadius: '14px',
                background: '#ffffff',
                color: '#1e1b36',
                border: '1px solid #e5e7eb',
                boxShadow: '0 12px 30px rgba(0,0,0,0.16)'
              }}
            >
              <p
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '1.5px',
                  color: '#888',
                  padding: '4px 8px 10px'
                }}
              >
                YOUR WORKSPACES
              </p>

              <button
                type="button"
                onClick={() => setWorkspaceOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  width: '100%',
                  padding: '10px 8px',
                  border: 0,
                  borderRadius: '9px',
                  background: '#f3f0ff',
                  color: '#5b4bd8',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <div className="workspace-avatar">A</div>

                <span style={{ flex: 1 }}>
                  <b style={{ display: 'block', fontSize: '12px' }}>
                    Admin workspace
                  </b>
                  <small style={{ fontSize: '10px', color: '#888' }}>
                    Free plan
                  </small>
                </span>

                <Check size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Existing workspace card */}
        <div className="workspace-switch">
          <div className="workspace-avatar">A</div>
          <div className="workspace-copy">
            <b>Admin workspace</b>
            <small>Free plan</small>
          </div>
          <span className="workspace-dots">•••</span>
        </div>

        <p className="nav-label">WORKSPACE</p>

        {/* Navigation */}
        <nav className="nav-links">
          {links.map(({ to, label, icon: Icon, end, featured }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''} ${featured ? 'ai-nav-link' : ''}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
              {featured && <span className="nav-new">AI</span>}
            </NavLink>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">
              <CircleHelp size={17} />
            </div>
            <div>
              <b>Need a hand?</b>
              <small>Visit our help center</small>
            </div>
          </div>

          <div className="sidebar-profile">
            <div className="profile-avatar">AD</div>
            <div className="profile-copy">
              <b>Admin</b>
              <small>Workspace owner</small>
            </div>
            <span className="profile-menu">•••</span>
          </div>
        </div>

      </aside>
    </>
  )
}
