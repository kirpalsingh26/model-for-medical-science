import sys
from pathlib import Path
import pytest
from fastapi.testclient import TestClient

AI_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(AI_DIR))

from app.main import app

client = TestClient(app)

def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    json_data = response.json()
    assert "status" in json_data
    assert json_data["service"] == "Unified Medical AI Inference Service"
    assert "models" in json_data

def test_model_info_endpoint():
    response = client.get("/model/info")
    assert response.status_code == 200
    json_data = response.json()
    assert "benchmarks" in json_data
    assert json_data["benchmarks"]["mri_vision"]["accuracy"] == 0.9969

def test_samples_endpoint():
    response = client.get("/samples")
    assert response.status_code == 200
    json_data = response.json()
    assert "samples" in json_data
