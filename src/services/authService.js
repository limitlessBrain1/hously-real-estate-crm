import storage from '../utils/storage';
import { simulateDelay } from './api';
import { INITIAL_USER } from '../utils/seedData';

export const authService = {
  login: async ({ email, password }) => {
    await simulateDelay(400);
    if (!email || !password) {
      throw new Error('Email and password are required');
    }
    // Allow demo credentials or stored user
    const existingUser = storage.get('user') || INITIAL_USER;
    const token = 'mock_jwt_hously_token_' + Date.now();
    storage.set('auth_token', token);
    storage.set('user', existingUser);
    return { user: existingUser, token };
  },

  register: async ({ name, email, password: _password, role = 'Sales Executive' }) => {
    await simulateDelay(500);
    const newUser = {
      id: 'usr-' + Date.now(),
      name,
      email,
      role,
      department: 'Real Estate Sales',
      phone: '+91 99000 00000',
      avatar: name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase(),
      notificationsEnabled: true
    };
    const token = 'mock_jwt_hously_token_' + Date.now();
    storage.set('auth_token', token);
    storage.set('user', newUser);
    return { user: newUser, token };
  },

  forgotPassword: async (email) => {
    await simulateDelay(400);
    return { success: true, message: `Password reset link dispatched to ${email}` };
  },

  getCurrentUser: () => {
    return storage.get('user') || INITIAL_USER;
  },

  isAuthenticated: () => {
    return !!storage.get('auth_token');
  },

  logout: () => {
    storage.remove('auth_token');
  }
};

export default authService;
