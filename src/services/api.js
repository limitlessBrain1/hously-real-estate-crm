import axios from 'axios';
import storage from '../utils/storage';
import {
  INITIAL_USER,
  INITIAL_PROPERTIES,
  INITIAL_LEADS,
  INITIAL_FOLLOWUPS,
  INITIAL_SITE_VISITS,
  INITIAL_NOTIFICATIONS
} from '../utils/seedData';

// Centralized Axios client
export const api = axios.create({
  baseURL: '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Interceptor for simulated auth tokens
api.interceptors.request.use((config) => {
  const token = storage.get('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * Initialize LocalStorage with seed data if not present
 */
export const initializeStorageData = () => {
  if (!storage.get('initialized')) {
    storage.set('user', INITIAL_USER);
    storage.set('auth_token', 'mock_jwt_hously_token_secure_demo');
    storage.set('properties', INITIAL_PROPERTIES);
    storage.set('leads', INITIAL_LEADS);
    storage.set('followups', INITIAL_FOLLOWUPS);
    storage.set('site_visits', INITIAL_SITE_VISITS);
    storage.set('notifications', INITIAL_NOTIFICATIONS);
    storage.set('initialized', true);
  }
};

/**
 * Helper to simulate network latency for realistic UX loading states
 */
export const simulateDelay = (ms = 300) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export default api;
