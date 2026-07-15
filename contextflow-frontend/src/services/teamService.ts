import api from '../api/axios';
import { Team } from '../types';

export const teamService = {
  getAll: async (): Promise<Team[]> => {
    const response = await api.get('/teams');
    return response.data;
  },
  getById: async (id: number): Promise<Team> => {
    const response = await api.get(`/teams/${id}`);
    return response.data;
  },
  create: async (data: Partial<Team>): Promise<Team> => {
    const response = await api.post('/teams', data);
    return response.data;
  },
  update: async (id: number, data: Partial<Team>): Promise<Team> => {
    const response = await api.put(`/teams/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/teams/${id}`);
  },
};
