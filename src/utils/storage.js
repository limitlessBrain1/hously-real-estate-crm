/**
 * LocalStorage wrapper with safe JSON serialization and error fallbacks
 */
const STORAGE_PREFIX = 'hously_crm_';

export const storage = {
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(STORAGE_PREFIX + key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.warn(`[storage.get] Error reading ${key}:`, error);
      return defaultValue;
    }
  },

  set: (key, value) => {
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`[storage.set] Error saving ${key}:`, error);
      return false;
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(STORAGE_PREFIX + key);
      return true;
    } catch (error) {
      console.error(`[storage.remove] Error removing ${key}:`, error);
      return false;
    }
  },

  clearAll: () => {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith(STORAGE_PREFIX))
        .forEach((k) => localStorage.removeItem(k));
      return true;
    } catch (error) {
      console.error('[storage.clearAll] Error:', error);
      return false;
    }
  }
};

export default storage;
