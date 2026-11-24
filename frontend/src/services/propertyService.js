import { api } from './api';

// Property service using real backend API
export const propertyService = {
  getAll: async () => {
    const response = await api.get('/properties');
    return response.data.data;
  },
  getById: async (id) => {
    const response = await api.get(`/properties/${id}`);
    return response.data.data;
  },
  create: async (data) => {
    const response = await api.post('/properties', data);
    return response.data.data;
  },
  update: async (id, data) => {
    const response = await api.put(`/properties/${id}`, data);
    return response.data.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/properties/${id}`);
    return response.data;
  },
};

export default propertyService;
