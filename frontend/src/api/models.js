import { apiClient } from './client';

export const getModelInfo = async () => {
  try {
    return await apiClient.get('/model/info');
  } catch {
    return await apiClient.get('/model/registry');
  }
};

export const getSampleImages = async () => {
  try {
    return await apiClient.get('/samples');
  } catch {
    return await apiClient.get('/model/samples');
  }
};

export const getModelSamples = getSampleImages;

export const trainMriModel = async (epochs = 5, batchSize = 64) => {
  return apiClient.post('/train/mri', { epochs, batch_size: batchSize });
};

export const modelApi = {
  getModelInfo,
  getSampleImages,
  getModelSamples,
  trainMriModel
};
