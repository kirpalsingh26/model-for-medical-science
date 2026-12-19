import { apiClient } from './client';

export const predictMri = async ({ file, sampleUrl, colormap = 'jet' }) => {
  const formData = new FormData();
  if (file) {
    formData.append('file', file);
  } else if (sampleUrl) {
    formData.append('sample_url', sampleUrl);
  }
  formData.append('colormap', colormap);

  return apiClient.post('/predict/mri', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

export const predictMriSample = async (sampleUrl, colormap = 'jet') => {
  return predictMri({ sampleUrl, colormap });
};

export const predictStroke = async (strokeData) => {
  return apiClient.post('/predict/stroke', strokeData);
};

export const simulateStroke = async (strokeData) => {
  return apiClient.post('/simulate/stroke', strokeData);
};

export const askAssistant = async (query, contextType = 'general') => {
  return apiClient.post('/clinical/assistant', { query, context_type: contextType });
};

export const predictionApi = {
  predictMri,
  predictMriSample,
  predictStroke,
  simulateStroke,
  askAssistant
};
