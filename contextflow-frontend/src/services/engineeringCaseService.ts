import api from '../api/axios';
import { EngineeringCase } from '../types';

export const engineeringCaseService = {
  getAll: async (): Promise<EngineeringCase[]> => {
    const response = await api.get('/cases');
    return response.data;
  },
  getById: async (id: number): Promise<EngineeringCase> => {
    const response = await api.get(`/cases/${id}`);
    return response.data;
  },
  create: async (data: Partial<EngineeringCase>): Promise<EngineeringCase> => {
    const response = await api.post('/cases', data);
    return response.data;
  },
  update: async (id: number, data: Partial<EngineeringCase>): Promise<EngineeringCase> => {
    const response = await api.put(`/cases/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/cases/${id}`);
  },
  updateStatus: async (id: number, status: string): Promise<EngineeringCase> => {
    const response = await api.patch(`/cases/${id}/status`, { status });
    return response.data;
  },
};
