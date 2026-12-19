import { apiClient } from './client';

export const modelApi = {
  getModelInfo: async () => {
    try {
      return await apiClient.get('/model/info');
    } catch {
      return await apiClient.get('/model/registry');
    }
  },
  getSampleImages: async () => {
    try {
      return await apiClient.get('/samples');
    } catch {
      return await apiClient.get('/model/samples');
    }
  },
  trainMriModel: async (epochs = 5, batchSize = 64) => {
    return apiClient.post('/train/mri', { epochs, batch_size: batchSize });
  }
};
