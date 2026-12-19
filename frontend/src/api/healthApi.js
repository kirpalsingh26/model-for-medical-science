import { apiClient } from './client';

export const healthApi = {
  getSystemHealth: async () => {
    return apiClient.get('/health');
  }
};
