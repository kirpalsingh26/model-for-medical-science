const express = require('express');
const router = express.Router();
const { upload, validateStrokeInput } = require('../middleware/validation.middleware');
const predictController = require('../controllers/prediction.controller');

router.post('/mri', upload.single('file'), predictController.handleMriPrediction);
router.post('/stroke', validateStrokeInput, predictController.handleStrokePrediction);

module.exports = router;
