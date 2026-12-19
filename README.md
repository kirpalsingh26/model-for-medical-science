# UNIFIED MEDICAL AI PLATFORM — PRODUCTION CONVERSION

[![Python 3.10+](https://img.shields.io/badge/Python-3.10%2B-blue.svg)](https://www.python.org/)
[![Node.js 18+](https://img.shields.io/badge/Node.js-18%2B-green.svg)](https://nodejs.org/)
[![React 18](https://img.shields.io/badge/React-18-sky.svg)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100%2B-teal.svg)](https://fastapi.tiangolo.com/)
[![License](https://img.shields.io/badge/License-Medical%20Research-amber.svg)]()

Production full-stack web application transforming validated Medical AI research models (`MASTER_MEDICAL_AI.ipynb`) into a scalable, secure, multi-tier enterprise platform.

---

## Key Highlights

- **Brain MRI Neuroimaging Classifier (`MedResNet`)**: 2D axial Brain MRI tumor classifier with Squeeze-and-Excitation (SE) Attention ($305,522$ parameters). Achieves **99.69% Test Accuracy** and **99.89% Clinical Sensitivity** on 8,710 MRI volumes.
- **Stroke Risk Stacking Ensemble (`StackingStrokeRiskClassifier`)**: Multi-model stacking ensemble combining Random Forest, ExtraTrees, and Gradient Boosting with Logistic Regression meta-learning. Evaluates patient clinical biomarkers (glucose, BMI, age, hypertension).
- **Node.js Express Security Gateway**: Protected perimeter with Helmet headers, CORS validation, rate limiting, request schema validation, and safe error masking.
- **Modern Premium Light-Themed React UI**: Built with React 18, Vite, Tailwind CSS, Lucide Icons, featuring live status badges, interactive scan upload / sample dataset loader, probability meters, risk tiering, feature importance graphs, and clinical disclaimers.

---

## Target Architecture

```text
medical-ai-platform/
│
├── frontend/             # React + Vite + Tailwind CSS Premium Light UI
├── backend/              # Node.js + Express Gateway (Port 5001)
├── ai-service/           # FastAPI Python AI Inference Microservice (Port 8000)
├── data/                 # Brain MRI scans and stroke CSV datasets
├── models/
│   └── final/            # Serialized trained PyTorch & Scikit-Learn models
├── notebooks/
│   └── MASTER_MEDICAL_AI.ipynb  # Consolidated research notebook
├── tests/                # Automated End-to-End integration test suite
├── docker/               # Dockerfiles for AI Service, Backend, Frontend
├── docker-compose.yml    # Multi-tier containerization manifest
├── README.md
├── API_DOCUMENTATION.md
├── ARCHITECTURE.md
└── DEPLOYMENT.md
```

---

## Quick Start

### 1. Start Python AI Service
```bash
PYTHONPATH=ai-service python3 -m uvicorn app.main:app --port 8000 --host 127.0.0.1
```

### 2. Start Node Gateway
```bash
cd backend
npm install && node src/server.js
```

### 3. Start React Frontend
```bash
cd frontend
npm install && npm run dev -- --port 3000
```

### 4. Run Automated End-to-End Verification
```bash
python3 tests/e2e_integration_test.py
```

---

## Clinical Disclaimer

This system is intended for research and development purposes unless independently validated and authorized for clinical use. Model outputs should not be treated as a substitute for professional medical judgment.
