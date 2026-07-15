import api from '../api/axios';
import { Comment } from '../types';

export const commentService = {
  getAll: async (): Promise<Comment[]> => {
    const response = await api.get('/comments');
    return response.data;
  },
  getById: async (id: number): Promise<Comment> => {
    const response = await api.get(`/comments/${id}`);
    return response.data;
  },
  create: async (data: Partial<Comment>): Promise<Comment> => {
    const response = await api.post('/comments', data);
    return response.data;
  },
  update: async (id: number, data: Partial<Comment>): Promise<Comment> => {
    const response = await api.put(`/comments/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/comments/${id}`);
  },
  getByCaseId: async (caseId: number): Promise<Comment[]> => {
    const response = await api.get(`/comments/case/${caseId}`);
    return response.data;
  },
};
