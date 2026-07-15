import api from '../api/axios';
import { CaseContext } from '../types';

export const caseContextService = {
  getByCaseId: async (caseId: number): Promise<CaseContext[]> => {
    const response = await api.get(`/cases/${caseId}/context`);
    return response.data;
  },
  create: async (caseId: number, data: Partial<CaseContext>): Promise<CaseContext> => {
    const response = await api.post(`/cases/${caseId}/context`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/context/${id}`);
  }
};
