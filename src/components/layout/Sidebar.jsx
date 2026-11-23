import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Users,
  PhoneCall,
  CalendarCheck,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import HouslyLogo from '../common/HouslyLogo';
import { useCrm } from '../../context/CrmContext';

export const Sidebar = () => {
  const {
    sidebarCollapsed,
    toggleSidebar,
    mobileSidebarOpen,
    closeMobileSidebar,
    unreadNotificationsCount
  } = useCrm();

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/properties', label: 'Properties', icon: Building2 },
    { to: '/leads', label: 'Leads', icon: Users },
    { to: '/follow-ups', label: 'Follow-ups', icon: PhoneCall },
    { to: '/site-visits', label: 'Site Visits', icon: CalendarCheck },
    {
      to: '/notifications',
      label: 'Notifications',
      icon: Bell,
      badge: unreadNotificationsCount > 0 ? unreadNotificationsCount : null
    },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      <div 
        className={`sidebar-backdrop ${mobileSidebarOpen ? 'active' : ''}`}
        onClick={closeMobileSidebar}
      />

      <aside className={`app-sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${mobileSidebarOpen ? 'mobile-open' : ''}`}>
        {/* Brand Header */}
        <div className="sidebar-header">
          <Link to="/dashboard" className="sidebar-brand" onClick={closeMobileSidebar}>
            <HouslyLogo collapsed={sidebarCollapsed} height={34} />
          </Link>
          <button 
            type="button"
            className="sidebar-collapse-btn" 
            onClick={toggleSidebar}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="sidebar-nav">
          {!sidebarCollapsed && (
            <div className="nav-section-title">Navigation</div>
          )}

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={closeMobileSidebar}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <Icon className="nav-icon" />
                {!sidebarCollapsed && <span className="nav-text">{item.label}</span>}
                {!sidebarCollapsed && item.badge && (
                  <span className="nav-badge">{item.badge}</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          {!sidebarCollapsed ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={16} color="var(--hously-blue)" />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-primary)' }}>
                  Hously Core CRM
                </span>
                <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                  v1.0.0 • Enterprise
                </span>
              </div>
            </div>
          ) : (
            <ShieldCheck size={18} color="var(--hously-blue)" style={{ margin: '0 auto' }} />
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
