const express = require('express');
const router = express.Router();
const modelController = require('../controllers/model.controller');

router.get('/info', modelController.getModelDetails);
router.get('/registry', modelController.getModelDetails);
router.get('/samples', modelController.getSamplesList);

module.exports = router;
