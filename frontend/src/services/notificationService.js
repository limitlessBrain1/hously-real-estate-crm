import storage from '../utils/storage';
import { simulateDelay } from './api';

export const notificationService = {
  getAll: async () => {
    await simulateDelay(200);
    return storage.get('notifications', []);
  },

  markAsRead: async (id) => {
    await simulateDelay(150);
    const notifications = storage.get('notifications', []);
    const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    storage.set('notifications', updated);
    return updated;
  },

  markAllAsRead: async () => {
    await simulateDelay(200);
    const notifications = storage.get('notifications', []);
    const updated = notifications.map((n) => ({ ...n, read: true }));
    storage.set('notifications', updated);
    return updated;
  },

  addNotification: async (data) => {
    const notifications = storage.get('notifications', []);
    const newNotif = {
      ...data,
      id: 'notif-' + Date.now(),
      read: false,
      timestamp: new Date().toISOString()
    };
    notifications.unshift(newNotif);
    storage.set('notifications', notifications);
    return newNotif;
  }
};

export default notificationService;
