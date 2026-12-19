# DEPLOYMENT GUIDE — MEDICAL AI PLATFORM

## 1. Quick Start Local Development

### Step 1: Install Python AI Dependencies
```bash
cd ai-service
pip install -r requirements.txt
```

### Step 2: Start Python AI Microservice
```bash
PYTHONPATH=ai-service python3 -m uvicorn app.main:app --port 8000 --host 127.0.0.1
```
*Health Check*: `http://127.0.0.1:8000/health`

### Step 3: Install Node Backend Dependencies & Start Gateway
```bash
cd backend
npm install
node src/server.js
```
*Health Check*: `http://127.0.0.1:5001/api/health`

### Step 4: Install React Frontend Dependencies & Launch UI
```bash
cd frontend
npm install
npm run dev -- --port 3000
```
*Open Browser*: `http://localhost:3000`

---

## 2. Running Automated Verification Suite

Run full-stack end-to-end integration test:
```bash
python3 tests/e2e_integration_test.py
```

Run Python AI unit tests:
```bash
PYTHONPATH=ai-service pytest ai-service/tests
```

Run dataset & preprocessing tests:
```bash
pytest tests/test_data.py tests/test_preprocessing.py tests/test_model.py tests/test_inference.py
```

Build production React bundle:
```bash
cd frontend && npm run build
```

---

## 3. Docker Compose Deployment

```bash
docker-compose up --build -d
```
Services launched:
- Python AI Service: `http://localhost:8000`
- Node Backend Gateway: `http://localhost:5001`
- React Frontend (Nginx): `http://localhost:3000`
