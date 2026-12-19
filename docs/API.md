# API DOCUMENTATION — MEDICAL AI PLATFORM

**Base URL Gateway**: `http://localhost:5001/api`  
**Internal Python AI Microservice**: `http://localhost:8000/api/v1`

---

## 1. System Health Endpoint

### `GET /api/health`
Evaluates live operational health of Node backend gateway and Python FastAPI AI service.

#### Response Example
```json
{
  "success": true,
  "data": {
    "backend": {
      "status": "online",
      "uptime": 35.09,
      "timestamp": "2026-08-27T05:20:16.873Z"
    },
    "ai_service": {
      "status": "READY",
      "service": "Unified Medical AI Inference Service",
      "version": "1.0.0",
      "device": "mps",
      "models": {
        "brain_mri_model": {
          "loaded": true,
          "architecture": "MedResNet + SE Attention"
        },
        "stroke_risk_model": {
          "loaded": true,
          "architecture": "Stacking Ensemble (RF + ExtraTrees + GradBoost)"
        }
      }
    },
    "system_status": "HEALTHY"
  }
}
```

---

## 2. Model Metadata Endpoints

### `GET /api/model/info`
Returns registered model benchmarks, layer topology, and validation metrics.

#### Response Example
```json
{
  "success": true,
  "data": {
    "benchmarks": {
      "mri_vision": {
        "accuracy": 0.9969,
        "roc_auc": 0.9998,
        "sensitivity": 0.9989,
        "specificity": 0.9924,
        "precision": 0.9967,
        "f1_score": 0.9978
      },
      "stroke_tabular": {
        "roc_auc": 0.842,
        "model_type": "Stacking Classifier"
      }
    }
  }
}
```

### `GET /api/model/samples`
Returns list of pre-validated axial MRI sample scans available for interactive testing.

---

## 3. Inference Endpoints

### `POST /api/predict/mri`
Submits 2D axial Brain MRI image for PyTorch `MedResNet` classification.

#### Headers
`Content-Type: multipart/form-data` or `application/x-www-form-urlencoded`

#### Body Parameters
- `file`: Multipart file upload (JPG/PNG)
- `sample_url`: Relative path or base64 data string of a sample scan

#### Response Example
```json
{
  "success": true,
  "data": {
    "diagnosis": "Tumor Positive",
    "probability": 0.9996,
    "confidence": 0.9996,
    "preview_base64": "/9j/4AAQSkZJRg...",
    "model_architecture": "MedResNet + SE Attention",
    "timestamp": "2026-08-27T05:20:17.100Z"
  }
}
```

---

### `POST /api/predict/stroke`
Submits patient clinical biomarkers for Stacking Ensemble stroke risk evaluation.

#### Headers
`Content-Type: application/json`

#### Request Payload
```json
{
  "age": 67.0,
  "gender": "Male",
  "avg_glucose_level": 228.69,
  "bmi": 36.6,
  "hypertension": 1,
  "heart_disease": 1,
  "ever_married": "Yes",
  "work_type": "Private",
  "Residence_type": "Urban",
  "smoking_status": "formerly smoked"
}
```

#### Response Example
```json
{
  "success": true,
  "data": {
    "probability": 0.5251,
    "risk_level": "High Risk",
    "is_fallback": false,
    "model_architecture": "Stacking Ensemble (RF + ExtraTrees + GradBoost -> LogisticRegression)",
    "timestamp": "2026-08-27T05:20:16.900Z"
  }
}
```

---

## 4. Error Response Format

#### Response Example (400 Bad Request)
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid stroke risk calculation payload.",
    "details": [
      "age must be a number between 0 and 120."
    ]
  }
}
```
