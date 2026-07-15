import api from '../api/axios';
import { AnalyticsData } from '../types';

export const analyticsService = {
  getAnalytics: async (): Promise<AnalyticsData> => {
    const response = await api.get('/analytics');
    return response.data;
  },
};
