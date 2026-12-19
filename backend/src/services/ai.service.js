const axios = require('axios');
const FormData = require('form-data');
const { AI_SERVICE_URL } = require('../config/environment');
const logger = require('../utils/logger');

const aiClient = axios.create({
  baseURL: AI_SERVICE_URL,
  timeout: 30000
});

async function checkAiHealth() {
  try {
    const res = await aiClient.get('/health');
    return res.data;
  } catch (err) {
    logger.warn(`AI service health check failed: ${err.message}`);
    return {
      status: 'UNAVAILABLE',
      error: err.message
    };
  }
}

async function getModelInfo() {
  const res = await aiClient.get('/model/info');
  return res.data;
}

async function getSamples() {
  const res = await aiClient.get('/samples');
  return res.data;
}

async function predictMri({ fileBuffer, fileName, mimeType, sampleUrl }) {
  const form = new FormData();
  if (fileBuffer) {
    form.append('file', fileBuffer, {
      filename: fileName || 'scan.jpg',
      contentType: mimeType || 'image/jpeg'
    });
  } else if (sampleUrl) {
    form.append('sample_url', sampleUrl);
  }

  const res = await aiClient.post('/predict/mri', form, {
    headers: {
      ...form.getHeaders()
    }
  });
  return res.data;
}

async function predictStroke(payload) {
  const res = await aiClient.post('/predict/stroke', payload);
  return res.data;
}

async function simulateStroke(payload) {
  const res = await aiClient.post('/simulate/stroke', payload);
  return res.data;
}

async function askAssistant(payload) {
  const res = await aiClient.post('/clinical/assistant', payload);
  return res.data;
}

async function trainMri(payload) {
  const res = await aiClient.post('/train/mri', payload);
  return res.data;
}

module.exports = {
  checkAiHealth,
  getModelInfo,
  getSamples,
  predictMri,
  predictStroke,
  simulateStroke,
  askAssistant,
  trainMri,
  aiClient
};
