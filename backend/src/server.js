const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { PORT, CORS_ORIGIN } = require('./config/environment');
const rateLimiter = require('./middleware/rate-limit.middleware');
const errorHandler = require('./middleware/error.middleware');
const healthRoutes = require('./routes/health.routes');
const modelRoutes = require('./routes/model.routes');
const predictionRoutes = require('./routes/prediction.routes');
const logger = require('./utils/logger');

const app = express();

// Security Headers
app.use(helmet());

// CORS Configuration
app.use(cors({
  origin: CORS_ORIGIN,
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate Limiting
app.use('/api', rateLimiter);

// Body Parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request Logging
app.use((req, res, next) => {
  logger.info(`HTTP ${req.method} ${req.originalUrl}`);
  next();
});

// API Routes
app.use('/api', healthRoutes);
app.use('/api/model', modelRoutes);
app.use('/api/predict', predictionRoutes);

const predictController = require('./controllers/prediction.controller');
const modelController = require('./controllers/model.controller');
const aiService = require('./services/ai.service');

app.post('/api/simulate/stroke', predictController.handleStrokeSimulation);
app.post('/api/clinical/assistant', predictController.handleClinicalAssistant);
app.get('/api/samples', modelController.getSamplesList);
app.post('/api/train/mri', async (req, res, next) => {
  try {
    const result = await aiService.trainMri(req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
});
app.get('/api/sample_file', async (req, res, next) => {
  try {
    const response = await aiService.aiClient.get('/sample_file', {
      params: req.query,
      responseType: 'stream'
    });
    response.data.pipe(res);
  } catch (err) {
    next(err);
  }
});

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: `Cannot ${req.method} ${req.originalUrl}`
    }
  });
});

// Centralized Error Handler
app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => {
    logger.info(`🚀 Node.js Backend Gateway running on http://localhost:${PORT}`);
  });
}

module.exports = app;
