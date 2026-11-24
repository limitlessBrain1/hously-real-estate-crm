import storage from '../utils/storage';
import { simulateDelay } from './api';
import { INITIAL_USER } from '../utils/seedData';

export const profileService = {
  getProfile: async () => {
    await simulateDelay(200);
    return storage.get('user') || INITIAL_USER;
  },

  updateProfile: async (data) => {
    await simulateDelay(300);
    const current = storage.get('user') || INITIAL_USER;
    const updated = { ...current, ...data };
    storage.set('user', updated);
    return updated;
  },

  changePassword: async ({ currentPassword, newPassword }) => {
    await simulateDelay(400);
    if (!currentPassword || !newPassword) {
      throw new Error('All fields are required');
    }
    return { success: true, message: 'Password successfully updated' };
  }
};

export default profileService;
