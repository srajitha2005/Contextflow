import api from '../api/axios';
import { Organization } from '../types';

export const organizationService = {
  getAll: async (): Promise<Organization[]> => {
    const response = await api.get('/organizations');
    return response.data;
  },
  getById: async (id: number): Promise<Organization> => {
    const response = await api.get(`/organizations/${id}`);
    return response.data;
  },
  create: async (data: Partial<Organization>): Promise<Organization> => {
    const response = await api.post('/organizations', data);
    return response.data;
  },
  update: async (id: number, data: Partial<Organization>): Promise<Organization> => {
    const response = await api.put(`/organizations/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/organizations/${id}`);
  },
};
