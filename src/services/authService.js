import api from './api';
import storage from '../utils/storage';

export const authService = {
  /**
   * Log in user via backend API
   * @param {{ email: string, password: string }} credentials
   * @returns {Promise<{ user: Object, token: string }>}
   */
  login: async ({ email, password }) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { user, token } = response.data;

      if (token) {
        storage.set('auth_token', token);
      }
      if (user) {
        storage.set('user', user);
      }

      return { user, token };
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Login failed. Please try again.';
      throw new Error(message);
    }
  },

  /**
   * Register new executive account via backend API
   * @param {{ name: string, email: string, password: string, role?: string, confirmPassword?: string }} userData
   * @returns {Promise<{ user: Object, token: string }>}
   */
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      const { user, token } = response.data;

      if (token) {
        storage.set('auth_token', token);
      }
      if (user) {
        storage.set('user', user);
      }

      return { user, token };
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Registration failed.';
      throw new Error(message);
    }
  },

  /**
   * Fetch current authenticated user profile from backend
   * @returns {Promise<Object>}
   */
  getMe: async () => {
    try {
      const response = await api.get('/auth/me');
      const user = response.data.user;
      if (user) {
        storage.set('user', user);
      }
      return user;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      throw new Error(message);
    }
  },

  /**
   * Get cached user from localStorage
   */
  getCurrentUser: () => {
    return storage.get('user');
  },

  /**
   * Check if token is present
   */
  isAuthenticated: () => {
    return !!storage.get('auth_token');
  },

  /**
   * Log out current user
   */
  logout: () => {
    storage.remove('auth_token');
    storage.remove('user');
  },

  /**
   * Forgot password flow placeholder
   */
  forgotPassword: async (email) => {
    // Note: Live SMTP/email dispatch service is not yet enabled in this environment.
    return {
      success: true,
      message: `Password reset request registered for ${email}. (Note: Live email service requires SMTP configuration in production.)`
    };
  }
};

export default authService;
