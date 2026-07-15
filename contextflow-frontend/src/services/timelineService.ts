import api from '../api/axios';
import { TimelineEvent } from '../types';

export const timelineService = {
  getAll: async (): Promise<TimelineEvent[]> => {
    const response = await api.get('/timeline-events');
    return response.data;
  },
  getById: async (id: number): Promise<TimelineEvent> => {
    const response = await api.get(`/timeline-events/${id}`);
    return response.data;
  },
  create: async (data: Partial<TimelineEvent>): Promise<TimelineEvent> => {
    const response = await api.post('/timeline-events', data);
    return response.data;
  },
  update: async (id: number, data: Partial<TimelineEvent>): Promise<TimelineEvent> => {
    const response = await api.put(`/timeline-events/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/timeline-events/${id}`);
  },
  getByCaseId: async (caseId: number): Promise<TimelineEvent[]> => {
    const response = await api.get(`/timeline-events/case/${caseId}`);
    return response.data;
  },
};
