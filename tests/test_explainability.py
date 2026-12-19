import sys
from pathlib import Path

# Add project root to sys.path
PROJECT_ROOT = Path(__file__).resolve().parent.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import pytest
import torch
import numpy as np
from PIL import Image
from server import mri_model, stroke_model, stroke_preprocessor, generate_gradcam_heatmap, StrokePayload, generate_stroke_recommendations, DEVICE

def test_mri_gradcam_generation():
    """Verify that Grad-CAM properly extracts saliency maps and bounding boxes."""
    # Create random synthetic grayscale image tensor (1, 1, 32, 32) on DEVICE
    sample_tensor = torch.rand(1, 1, 32, 32).to(DEVICE)
    gradcam_res = generate_gradcam_heatmap(mri_model, sample_tensor, target_class=1, colormap_name='jet')
    
    assert gradcam_res is not None
    assert "heatmap_pil" in gradcam_res
    assert isinstance(gradcam_res["heatmap_pil"], Image.Image)
    assert gradcam_res["heatmap_pil"].size == (256, 256)
    
    assert "bbox" in gradcam_res
    bbox = gradcam_res["bbox"]
    assert 0.0 <= bbox["center_x"] <= 1.0
    assert 0.0 <= bbox["center_y"] <= 1.0
    assert 0.0 <= bbox["coverage_percent"] <= 100.0

def test_stroke_recommendations_and_factors():
    """Verify that clinical recommendations and biomarker risk tiers are generated correctly."""
    high_risk_payload = StrokePayload(
        age=75.0,
        gender="Male",
        avg_glucose_level=230.0,
        bmi=36.0,
        hypertension=1,
        heart_disease=1,
        ever_married="Yes",
        work_type="Private",
        Residence_type="Urban",
        smoking_status="smokes"
    )
    recs = generate_stroke_recommendations(0.65, high_risk_payload)
    assert len(recs) >= 3
    
    categories = [r["category"] for r in recs]
    assert "Endocrine & Glycemic Control" in categories
    assert "Immediate Clinical Triage" in categories

def test_mri_model_forward():
    """Verify that MedResNet produces 2-class softmax logits on active DEVICE."""
    dummy_input = torch.randn(2, 1, 32, 32).to(DEVICE)
    mri_model.eval()
    with torch.no_grad():
        out = mri_model(dummy_input)
        assert out.shape == (2, 2)
        probs = torch.softmax(out, dim=1)
        assert torch.allclose(probs.sum(dim=1), torch.tensor([1.0, 1.0]).to(DEVICE), atol=1e-5)
