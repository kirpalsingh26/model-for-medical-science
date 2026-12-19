import sys
from pathlib import Path
import pytest
from PIL import Image
import torch

AI_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(AI_DIR))

from app.models.architectures import MedResNet
from app.preprocessing.mri import preprocess_mri_image
from app.inference.mri import predict_mri_scan

def test_mri_preprocessing_and_architecture():
    # Test blank dummy image
    img = Image.new("RGB", (100, 100), color=(128, 128, 128))
    tensor = preprocess_mri_image(img)
    assert tensor.shape == (1, 1, 32, 32)
    assert tensor.min() >= 0.0 and tensor.max() <= 1.0

    # Test forward pass through architecture
    model = MedResNet(num_classes=2)
    model.eval()
    with torch.no_grad():
        out = model(tensor)
    assert out.shape == (1, 2)

def test_mri_inference_with_gradcam():
    img = Image.new("RGB", (64, 64), color=(200, 200, 200))
    model = MedResNet(num_classes=2)
    res = predict_mri_scan(img, model)
    assert "diagnosis" in res
    assert "probability" in res
    assert "confidence" in res
    assert "preview_base64" in res
    assert 0.0 <= res["probability"] <= 1.0
