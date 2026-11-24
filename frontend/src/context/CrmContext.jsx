import React, { createContext, useContext, useState, useEffect } from 'react';
import notificationService from '../services/notificationService';

const CrmContext = createContext(null);

export const CrmProvider = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(2);

  const refreshNotificationCount = async () => {
    try {
      const list = await notificationService.getAll();
      const count = list.filter((n) => !n.read).length;
      setUnreadNotificationsCount(count);
    } catch (e) {
      console.warn('Failed to refresh notifications count:', e);
    }
  };

  useEffect(() => {
    refreshNotificationCount();
  }, []);

  const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);
  const toggleMobileSidebar = () => setMobileSidebarOpen((prev) => !prev);
  const closeMobileSidebar = () => setMobileSidebarOpen(false);

  const value = {
    sidebarCollapsed,
    setSidebarCollapsed,
    toggleSidebar,
    mobileSidebarOpen,
    setMobileSidebarOpen,
    toggleMobileSidebar,
    closeMobileSidebar,
    searchQuery,
    setSearchQuery,
    unreadNotificationsCount,
    refreshNotificationCount
  };

  return <CrmContext.Provider value={value}>{children}</CrmContext.Provider>;
};

export const useCrm = () => {
  const context = useContext(CrmContext);
  if (!context) {
    throw new Error('useCrm must be used within a CrmProvider');
  }
  return context;
};

export default CrmContext;
