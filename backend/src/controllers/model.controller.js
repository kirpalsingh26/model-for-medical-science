const aiService = require('../services/ai.service');

async function getModelDetails(req, res, next) {
  try {
    const data = await aiService.getModelInfo();
    res.json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
}

async function getSamplesList(req, res, next) {
  try {
    const data = await aiService.getSamples();
    res.json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getModelDetails,
  getSamplesList
};
