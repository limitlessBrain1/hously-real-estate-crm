import { api } from './api';

// Lead service using real backend API
export const leadService = {
  getAll: async () => {
    const response = await api.get('/leads');
    return response.data.data;
  },
  getById: async (id) => {
    const response = await api.get(`/leads/${id}`);
    return response.data.data;
  },
  create: async (data) => {
    const response = await api.post('/leads', data);
    return response.data.data;
  },
  update: async (id, data) => {
    const response = await api.put(`/leads/${id}`, data);
    return response.data.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/leads/${id}`);
    return response.data;
  },
};

export default leadService;
