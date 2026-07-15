import api from '../api/axios';

export const searchService = {
  searchByTitle: async (title: string): Promise<any> => {
    const response = await api.get(`/cases/search/title?title=${encodeURIComponent(title)}`);
    return response.data;
  },
  searchByStatus: async (status: string): Promise<any> => {
    const response = await api.get(`/cases/search/status?status=${encodeURIComponent(status)}`);
    return response.data;
  },
  searchByPriority: async (priority: string): Promise<any> => {
    const response = await api.get(`/cases/search/priority?priority=${encodeURIComponent(priority)}`);
    return response.data;
  }
};
