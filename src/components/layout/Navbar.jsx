import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  Menu,
  Search,
  Bell,
  Settings,
  LogOut,
  ChevronDown,
  User
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCrm } from '../../context/CrmContext';

const ROUTE_NAMES = {
  '/dashboard': 'Executive Dashboard',
  '/properties': 'Property Listings',
  '/leads': 'Lead Management',
  '/follow-ups': 'Customer Follow-ups',
  '/site-visits': 'Site Visits Schedule',
  '/notifications': 'Alerts & Notifications',
  '/settings': 'System Settings & Profile'
};

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { toggleMobileSidebar, unreadNotificationsCount, searchQuery, setSearchQuery } = useCrm();
  const location = useLocation();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Determine current page title
  const currentPath = location.pathname;
  let pageTitle = ROUTE_NAMES[currentPath] || 'Hously CRM';
  if (currentPath.startsWith('/properties/')) pageTitle = 'Property Details';
  if (currentPath.startsWith('/leads/')) pageTitle = 'Lead Profile';

  const userInitials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'EX';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="app-navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="mobile-menu-trigger"
          onClick={toggleMobileSidebar}
          title="Open menu"
        >
          <Menu size={20} />
        </button>

        <div className="navbar-breadcrumbs">
          <span>Hously</span>
          <span>/</span>
          <span className="breadcrumb-current">{pageTitle}</span>
        </div>
      </div>

      <div className="navbar-search">
        <Search size={16} className="navbar-search-icon" />
        <input
          type="text"
          placeholder="Search properties, leads, clients..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="navbar-right">
        {/* Notifications Icon */}
        <button
          type="button"
          className="navbar-action-btn"
          title="Notifications"
          onClick={() => navigate('/notifications')}
        >
          <Bell size={18} />
          {unreadNotificationsCount > 0 && <span className="navbar-action-badge" />}
        </button>

        {/* User Profile */}
        <div 
          className="navbar-profile" 
          ref={dropdownRef} 
          onClick={() => setProfileOpen((prev) => !prev)}
        >
          <div className="profile-avatar">
            {user?.avatar || userInitials}
          </div>
          <div className="profile-info">
            <span className="profile-name">{user?.name || 'Executive'}</span>
            <span className="profile-role">{user?.role || 'Sales Executive'}</span>
          </div>
          <ChevronDown size={14} color="var(--text-muted)" />

          {/* Dropdown Menu */}
          {profileOpen && (
            <div className="profile-dropdown" onClick={(e) => e.stopPropagation()}>
              <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-color)', marginBottom: '4px' }}>
                <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--hously-navy)' }}>
                  {user?.name || 'Executive'}
                </p>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  {user?.email || ''}
                </p>
              </div>

              <Link
                to="/settings"
                className="profile-dropdown-item"
                onClick={() => setProfileOpen(false)}
              >
                <User size={15} />
                <span>My Profile</span>
              </Link>
              <Link
                to="/settings"
                className="profile-dropdown-item"
                onClick={() => setProfileOpen(false)}
              >
                <Settings size={15} />
                <span>Preferences</span>
              </Link>

              <div className="profile-dropdown-divider" />

              <button
                type="button"
                className="profile-dropdown-item"
                style={{ width: '100%', color: 'var(--status-danger)', background: 'none' }}
                onClick={handleLogout}
              >
                <LogOut size={15} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
