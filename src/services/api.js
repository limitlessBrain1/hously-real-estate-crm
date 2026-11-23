import axios from 'axios';
import storage from '../utils/storage';
import {
  INITIAL_PROPERTIES,
  INITIAL_LEADS,
  INITIAL_FOLLOWUPS,
  INITIAL_SITE_VISITS,
  INITIAL_NOTIFICATIONS
} from '../utils/seedData';

// API Base URL from environment or default local port 5000
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Centralized Axios client for backend communication
export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Interceptor to attach JWT token to all outgoing requests
api.interceptors.request.use(
  (config) => {
    const token = storage.get('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor to handle authentication errors (expired or invalid token)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // If unauthorized on a protected resource, remove token
      const isAuthEndpoint = error.config?.url?.includes('/auth/login') || error.config?.url?.includes('/auth/register');
      if (!isAuthEndpoint) {
        storage.remove('auth_token');
        storage.remove('user');
      }
    }
    return Promise.reject(error);
  }
);

/**
 * Initialize LocalStorage with seed data for mock modules (properties, leads, etc.)
 */
export const initializeStorageData = () => {
  if (!storage.get('crm_seed_initialized')) {
    storage.set('properties', INITIAL_PROPERTIES);
    storage.set('leads', INITIAL_LEADS);
    storage.set('followups', INITIAL_FOLLOWUPS);
    storage.set('site_visits', INITIAL_SITE_VISITS);
    storage.set('notifications', INITIAL_NOTIFICATIONS);
    storage.set('crm_seed_initialized', true);
  }
};

/**
 * Helper to simulate network latency for UI modules still utilizing mock services
 */
export const simulateDelay = (ms = 300) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export default api;
