const multer = require('multer');

// Memory storage for file uploads
const upload = multer({
  limits: {
    fileSize: 10 * 1024 * 1024 // 10 MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('INVALID_FILE_TYPE: Only image files are allowed'), false);
    }
  }
});

function validateStrokeInput(req, res, next) {
  const {
    age, gender, avg_glucose_level, bmi,
    hypertension, heart_disease, ever_married,
    work_type, Residence_type, smoking_status
  } = req.body;

  const errors = [];

  if (typeof age !== 'number' || age < 0 || age > 120) {
    errors.push('age must be a number between 0 and 120.');
  }

  const allowedGenders = ['Male', 'Female', 'Other'];
  if (!allowedGenders.includes(gender)) {
    errors.push(`gender must be one of: ${allowedGenders.join(', ')}`);
  }

  if (typeof avg_glucose_level !== 'number' || avg_glucose_level < 40 || avg_glucose_level > 400) {
    errors.push('avg_glucose_level must be a number between 40 and 400.');
  }

  if (typeof bmi !== 'number' || bmi < 10 || bmi > 100) {
    errors.push('bmi must be a number between 10 and 100.');
  }

  if (![0, 1].includes(hypertension)) {
    errors.push('hypertension must be 0 or 1.');
  }

  if (![0, 1].includes(heart_disease)) {
    errors.push('heart_disease must be 0 or 1.');
  }

  const allowedMarried = ['Yes', 'No'];
  if (!allowedMarried.includes(ever_married)) {
    errors.push('ever_married must be Yes or No.');
  }

  const allowedResidence = ['Urban', 'Rural'];
  if (!allowedResidence.includes(Residence_type)) {
    errors.push('Residence_type must be Urban or Rural.');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Invalid stroke risk calculation payload.',
        details: errors
      }
    });
  }

  next();
}

module.exports = {
  upload,
  validateStrokeInput
};
