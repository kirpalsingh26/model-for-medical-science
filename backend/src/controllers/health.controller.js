const aiService = require('../services/ai.service');

async function getHealthStatus(req, res, next) {
  try {
    const aiHealth = await aiService.checkAiHealth();
    
    const backendOnline = true;
    const aiOnline = aiHealth.status === 'READY' || aiHealth.status === 'online';

    res.json({
      success: true,
      data: {
        backend: {
          status: 'online',
          uptime: process.uptime(),
          timestamp: new Date().toISOString()
        },
        ai_service: aiHealth,
        system_status: aiOnline ? 'HEALTHY' : 'DEGRADED'
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getHealthStatus
};
