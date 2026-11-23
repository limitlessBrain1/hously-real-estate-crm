import storage from '../utils/storage';
import { simulateDelay } from './api';

export const followupService = {
  getAll: async () => {
    await simulateDelay(200);
    return storage.get('followups', []);
  },

  create: async (data) => {
    await simulateDelay(300);
    const followups = storage.get('followups', []);
    const newFollowup = {
      ...data,
      id: 'foll-' + Date.now(),
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    followups.unshift(newFollowup);
    storage.set('followups', followups);
    return newFollowup;
  },

  updateStatus: async (id, status) => {
    await simulateDelay(250);
    const followups = storage.get('followups', []);
    const index = followups.findIndex((f) => f.id === id);
    if (index === -1) throw new Error('Followup not found');
    followups[index].status = status;
    if (status === 'Completed') {
      followups[index].completedAt = new Date().toISOString();
    }
    storage.set('followups', followups);
    return followups[index];
  }
};

export default followupService;
