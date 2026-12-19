import { apiClient } from './client';

export const getSystemHealth = async () => {
  return apiClient.get('/health');
};

export const fetchSystemHealth = getSystemHealth;

export const healthApi = {
  getSystemHealth
};
