import { apiClient } from './client';

export const predictionApi = {
  predictMri: async ({ file, sampleUrl, colormap = 'jet' }) => {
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
  },

  predictStroke: async (strokeData) => {
    return apiClient.post('/predict/stroke', strokeData);
  },

  simulateStroke: async (strokeData) => {
    return apiClient.post('/simulate/stroke', strokeData);
  },

  askAssistant: async (query, contextType = 'general') => {
    return apiClient.post('/clinical/assistant', { query, context_type: contextType });
  }
};
