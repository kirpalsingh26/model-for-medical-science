const aiService = require('../services/ai.service');

async function handleMriPrediction(req, res, next) {
  try {
    const file = req.file;
    const { sample_url } = req.body;

    if (!file && !sample_url) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'MISSING_PAYLOAD',
          message: 'Please provide either an image file upload or a valid sample_url.'
        }
      });
    }

    const aiResponse = await aiService.predictMri({
      fileBuffer: file ? file.buffer : null,
      fileName: file ? file.originalname : null,
      mimeType: file ? file.mimetype : null,
      sampleUrl: sample_url
    });

    res.json({
      success: true,
      data: {
        ...aiResponse.data,
        timestamp: new Date().toISOString()
      }
    });
  } catch (err) {
    next(err);
  }
}

async function handleStrokePrediction(req, res, next) {
  try {
    const aiResponse = await aiService.predictStroke(req.body);

    res.json({
      success: true,
      data: {
        ...aiResponse.data,
        timestamp: new Date().toISOString()
      }
    });
  } catch (err) {
    next(err);
  }
}

async function handleStrokeSimulation(req, res, next) {
  try {
    const aiResponse = await aiService.simulateStroke(req.body);
    res.json(aiResponse);
  } catch (err) {
    next(err);
  }
}

async function handleClinicalAssistant(req, res, next) {
  try {
    const aiResponse = await aiService.askAssistant(req.body);
    res.json(aiResponse);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  handleMriPrediction,
  handleStrokePrediction,
  handleStrokeSimulation,
  handleClinicalAssistant
};
