import api from '../api/axios';

export const dashboardService = {
  getMetrics: async (): Promise<any> => {
    const response = await api.get('/dashboard');
    return response.data;
  }
};
