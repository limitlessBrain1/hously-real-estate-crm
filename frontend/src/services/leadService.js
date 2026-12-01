import { api } from './api';

// Lead service using real backend API
export const leadService = {
  // Map backend fields to UI-friendly fields
  mapLead: (lead) => ({
    id: lead.id,
    name: lead.customer_name,
    phone: lead.phone,
    email: lead.email,
    source: lead.source,
    assignedExecutive: lead.assigned_executive,
    priority: lead.priority,
    stage: lead.stage,
    budget: lead.budget,
    remarks: lead.remarks,
    createdAt: lead.created_at,
  }),

  // Map UI fields to backend payload
  toBackendPayload: (data) => ({
    customer_name: data.name,
    phone: data.phone,
    email: data.email,
    source: data.source,
    assigned_executive: data.assignedExecutive,
    priority: data.priority,
    stage: data.stage,
    budget: data.budget,
    remarks: data.remarks,
  }),

  getAll: async () => {
    const response = await api.get('/leads');
    // response.data.data is an array of leads
    return (response.data.data || []).map(leadService.mapLead);
  },
  getById: async (id) => {
    const response = await api.get(`/leads/${id}`);
    return leadService.mapLead(response.data.data);
  },
  create: async (data) => {
    const payload = leadService.toBackendPayload(data);
    const response = await api.post('/leads', payload);
    return leadService.mapLead(response.data.data);
  },
  update: async (id, data) => {
    const payload = leadService.toBackendPayload(data);
    const response = await api.put(`/leads/${id}`, payload);
    return leadService.mapLead(response.data.data);
  },
  delete: async (id) => {
    const response = await api.delete(`/leads/${id}`);
    return response.data;
  },
};

export default leadService;

