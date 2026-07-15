import api from '../api/axios';
import { Notification } from '../types';

export const notificationService = {
  getAll: async (): Promise<Notification[]> => {
    const response = await api.get('/notifications');
    return response.data;
  },
  getById: async (id: number): Promise<Notification> => {
    const response = await api.get(`/notifications/${id}`);
    return response.data;
  },
  create: async (data: Partial<Notification>): Promise<Notification> => {
    const response = await api.post('/notifications', data);
    return response.data;
  },
  update: async (id: number, data: Partial<Notification>): Promise<Notification> => {
    const response = await api.put(`/notifications/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/notifications/${id}`);
  },
};
