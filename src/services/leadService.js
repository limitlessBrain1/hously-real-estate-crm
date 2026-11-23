import storage from '../utils/storage';
import { simulateDelay } from './api';

export const leadService = {
  getAll: async () => {
    await simulateDelay(250);
    return storage.get('leads', []);
  },

  getById: async (id) => {
    await simulateDelay(200);
    const leads = storage.get('leads', []);
    const lead = leads.find((l) => l.id === id);
    if (!lead) throw new Error('Lead not found');
    return lead;
  },

  create: async (data) => {
    await simulateDelay(350);
    const leads = storage.get('leads', []);
    const newLead = {
      ...data,
      id: 'lead-' + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    leads.unshift(newLead);
    storage.set('leads', leads);
    return newLead;
  },

  update: async (id, data) => {
    await simulateDelay(300);
    const leads = storage.get('leads', []);
    const index = leads.findIndex((l) => l.id === id);
    if (index === -1) throw new Error('Lead not found');
    leads[index] = { ...leads[index], ...data, updatedAt: new Date().toISOString() };
    storage.set('leads', leads);
    return leads[index];
  },

  delete: async (id) => {
    await simulateDelay(300);
    const leads = storage.get('leads', []);
    const filtered = leads.filter((l) => l.id !== id);
    storage.set('leads', filtered);
    return { success: true };
  }
};

export default leadService;
