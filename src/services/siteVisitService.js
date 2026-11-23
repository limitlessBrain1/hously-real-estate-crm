import storage from '../utils/storage';
import { simulateDelay } from './api';

export const siteVisitService = {
  getAll: async () => {
    await simulateDelay(200);
    return storage.get('site_visits', []);
  },

  create: async (data) => {
    await simulateDelay(300);
    const visits = storage.get('site_visits', []);
    const newVisit = {
      ...data,
      id: 'visit-' + Date.now(),
      status: 'Scheduled',
      createdAt: new Date().toISOString()
    };
    visits.unshift(newVisit);
    storage.set('site_visits', visits);
    return newVisit;
  },

  updateStatus: async (id, status, feedback = '') => {
    await simulateDelay(250);
    const visits = storage.get('site_visits', []);
    const index = visits.findIndex((v) => v.id === id);
    if (index === -1) throw new Error('Site visit not found');
    visits[index].status = status;
    if (feedback) visits[index].feedback = feedback;
    storage.set('site_visits', visits);
    return visits[index];
  }
};

export default siteVisitService;
