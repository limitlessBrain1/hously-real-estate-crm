import storage from '../utils/storage';
import { simulateDelay } from './api';

export const propertyService = {
  getAll: async () => {
    await simulateDelay(250);
    return storage.get('properties', []);
  },

  getById: async (id) => {
    await simulateDelay(200);
    const properties = storage.get('properties', []);
    const item = properties.find((p) => p.id === id);
    if (!item) throw new Error('Property not found');
    return item;
  },

  create: async (data) => {
    await simulateDelay(350);
    const properties = storage.get('properties', []);
    const newProperty = {
      ...data,
      id: 'prop-' + Date.now(),
      createdAt: new Date().toISOString()
    };
    properties.unshift(newProperty);
    storage.set('properties', properties);
    return newProperty;
  },

  update: async (id, data) => {
    await simulateDelay(300);
    const properties = storage.get('properties', []);
    const index = properties.findIndex((p) => p.id === id);
    if (index === -1) throw new Error('Property not found');
    properties[index] = { ...properties[index], ...data, updatedAt: new Date().toISOString() };
    storage.set('properties', properties);
    return properties[index];
  },

  delete: async (id) => {
    await simulateDelay(300);
    const properties = storage.get('properties', []);
    const filtered = properties.filter((p) => p.id !== id);
    storage.set('properties', filtered);
    return { success: true };
  }
};

export default propertyService;
