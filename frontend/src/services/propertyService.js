import { api } from './api';

// Property service using real backend API
// Maps UI field names to backend column names and vice‑versa.
const mapProperty = (prop) => ({
  id: prop.id,
  title: prop.title,
  // Backend uses `property_type`
  type: prop.property_type ?? prop.type,
  // Backend uses `listing_type` for purpose (Buy/Rent)
  purpose: prop.listing_type ?? prop.purpose,
  location: prop.location,
  price: prop.price,
  // Backend uses `bedrooms`
  bhk: prop.bedrooms ?? prop.bhk,
  area: prop.area,
  description: prop.description,
  status: prop.status,
  // Backend may store as JSON array; map to UI `images`
  images: prop.image_urls ?? prop.images,
});

const toBackendPayload = (data) => ({
  // Align with DB column names
  title: data.title,
  property_type: data.type,
  listing_type: data.purpose,
  location: data.location,
  price: data.price,
  bedrooms: data.bhk,
  area: data.area,
  description: data.description,
  status: data.status,
  images: data.images,
});

export const propertyService = {
  // Public showcase properties for landing page (no auth token required)
  getPublicShowcase: async () => {
    const response = await api.get('/properties/public');
    return (response.data.data || []).map(mapProperty);
  },
  getAll: async () => {
    const response = await api.get('/properties');
    // response.data.data is an array of raw DB rows
    return (response.data.data || []).map(mapProperty);
  },
  getById: async (id) => {
    const response = await api.get(`/properties/${id}`);
    return mapProperty(response.data.data);
  },
  create: async (data) => {
    const payload = toBackendPayload(data);
    const response = await api.post('/properties', payload);
    return mapProperty(response.data.data);
  },
  update: async (id, data) => {
    const payload = toBackendPayload(data);
    const response = await api.put(`/properties/${id}`, payload);
    return mapProperty(response.data.data);
  },
  delete: async (id) => {
    const response = await api.delete(`/properties/${id}`);
    return response.data;
  },
  uploadImages: async (files, onUploadProgress) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('images', file);
    });

    const response = await api.post('/properties/upload-images', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onUploadProgress && progressEvent.total) {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onUploadProgress(percentCompleted);
        }
      },
    });

    return response.data;
  },
};

export default propertyService;
