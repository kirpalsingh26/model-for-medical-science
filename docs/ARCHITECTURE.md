# ARCHITECTURE DOCUMENTATION — MEDICAL AI PLATFORM

## System Overview

```text
┌─────────────────────────────────────────────────────────┐
│              REACT FRONTEND (Vite + Tailwind)           │
│  Port 3000 • Premium Light Theme • Accessible Inter Font  │
└────────────────────────────┬────────────────────────────┘
                             │ HTTP JSON / Multipart
                             ▼
┌─────────────────────────────────────────────────────────┐
│            NODE.JS BACKEND GATEWAY (Express)            │
│  Port 5001 • Helmet Security • Rate Limiting • Validation│
└────────────────────────────┬────────────────────────────┘
                             │ HTTP Internal API
                             ▼
┌─────────────────────────────────────────────────────────┐
│           PYTHON AI INFERENCE SERVICE (FastAPI)         │
│  Port 8000 • Model Loader • Hardware Accelerator (MPS)  │
└────────────────────────────┬────────────────────────────┘
                             │ Torch / Joblib Inference
                             ▼
┌─────────────────────────────────────────────────────────┐
│              VALIDATED TRAINED MODEL ARTIFACTS          │
│  models/final/brain_mri_model.pt (MedResNet, 305k params)│
│  models/final/stroke_risk_model.joblib (Stacking Ens.)  │
│  models/final/stroke_preprocessor.joblib (Fit Pipeline) │
└─────────────────────────────────────────────────────────┘
```

---

## 1. Multi-Tier Separation of Concerns

1. **Frontend Tier (`frontend/`)**: React 18, Vite, Tailwind CSS light-theme UI, React Router DOM, Lucide Icons, Axios client layer.
2. **Backend Gateway Tier (`backend/`)**: Node.js Express server acting as security perimeter, rate limiter, input validator, CORS filter, and proxy to internal Python AI service.
3. **AI Inference Tier (`ai-service/`)**: FastAPI microservice loading PyTorch `MedResNet` and Scikit-Learn `StackingClassifier` models once at startup.
4. **Data & Models Tier (`models/`, `data/`)**: Serialized PyTorch state dicts, joblib pipeline artifacts, and patient dataset directories.
5. **Research Tier (`notebooks/`)**: Preserved `MASTER_MEDICAL_AI.ipynb` notebook for offline training, benchmarking, and experiment tracking.

---

## 2. Privacy & Governance Safeguards
- **Zero Logging of Sensitive Telemetry**: Express logger and FastAPI services strip out image buffers, patient identifiers, and raw medical inputs before writing to console/disk logs.
- **Path Traversal Protection**: Sample file serving validates exact canonical path prefix within `PROJECT_ROOT`.
- **Zero Data Leakage Preprocessing**: Preprocessor transformers are strictly fit on training data splits during research and serialized for production inference.
