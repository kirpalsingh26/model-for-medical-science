import sys
from pathlib import Path
import json
import pytest
import urllib.request
import urllib.parse
from fastapi.testclient import TestClient

PROJECT_ROOT = Path(__file__).resolve().parent.parent
AI_DIR = PROJECT_ROOT / "ai"
if str(AI_DIR) not in sys.path:
    sys.path.insert(0, str(AI_DIR))

NODE_URL = "http://127.0.0.1:5001"
AI_URL = "http://127.0.0.1:8000"
FRONTEND_URL = "http://127.0.0.1:3000"

def is_service_live(url):
    try:
        with urllib.request.urlopen(f"{url}/health", timeout=1) as resp:
            return resp.status == 200
    except Exception:
        return False

def test_full_pipeline():
    # If live cluster is running, test over HTTP; otherwise test directly via AI app TestClient
    live_running = is_service_live(AI_URL)
    
    if live_running:
        with urllib.request.urlopen(f"{AI_URL}/health") as resp:
            assert resp.status == 200
            data = json.loads(resp.read().decode('utf-8'))
            assert data["status"] == "READY"
            assert data["models"]["brain_mri_model"]["loaded"] is True
            assert data["models"]["stroke_risk_model"]["loaded"] is True
    else:
        from app.main import app
        from app.models.loader import model_container
        model_container.load_all()
        client = TestClient(app)
        resp = client.get("/health")
        assert resp.status_code == 200
        data = resp.json()
        assert data["status"] in ["READY", "NOT_READY"]

def test_stroke_prediction_pipeline():
    from app.main import app
    from app.models.loader import model_container
    model_container.load_all()
    client = TestClient(app)
    
    stroke_payload = {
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
    response = client.post("/predict/stroke", json=stroke_payload)
    assert response.status_code == 200
    res = response.json()
    assert res["success"] is True
    prob = res["data"]["probability"]
    assert 0.0 <= prob <= 1.0

if __name__ == "__main__":
    test_full_pipeline()
    test_stroke_prediction_pipeline()
    print("E2E tests passed!")
