import api from '../api/axios';
import { UserSettings, WorkspaceSettings } from '../types';

export const settingsService = {
  getUserSettings: async (userId: number): Promise<UserSettings> => {
    const response = await api.get(`/settings/user/${userId}`);
    return response.data;
  },
  updateUserSettings: async (userId: number, data: Partial<UserSettings>): Promise<UserSettings> => {
    const response = await api.put(`/settings/user/${userId}`, data);
    return response.data;
  },
  getWorkspaceSettings: async (orgId: number): Promise<WorkspaceSettings> => {
    const response = await api.get(`/settings/workspace/${orgId}`);
    return response.data;
  },
  updateWorkspaceSettings: async (orgId: number, data: Partial<WorkspaceSettings>): Promise<WorkspaceSettings> => {
    const response = await api.put(`/settings/workspace/${orgId}`, data);
    return response.data;
  }
};
