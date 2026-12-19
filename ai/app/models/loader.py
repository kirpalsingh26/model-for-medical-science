import os
import sys
import json
import torch
import joblib
import sklearn._loss

# Legacy sklearn unpickling compatibility patch
sys.modules['_loss'] = sklearn._loss
if not hasattr(sklearn._loss, 'CyHalfBinomialLoss'):
    sklearn._loss.CyHalfBinomialLoss = getattr(sklearn._loss, 'HalfBinomialLoss', None)

from app.config import (
    DEVICE, MRI_MODEL_PATH, STROKE_MODEL_PATH, STROKE_PREPROC_PATH, REGISTRY_PATH
)
from app.models.architectures import MedResNet

class ModelContainer:
    def __init__(self):
        self.mri_model = None
        self.mri_loaded = False
        self.stroke_model = None
        self.stroke_preprocessor = None
        self.stroke_loaded = False
        self.registry_data = {}

    def load_all(self):
        print(f"Loading AI Models on compute device: {DEVICE}")
        
        # Load PyTorch Brain MRI model
        try:
            self.mri_model = MedResNet(num_classes=2).to(DEVICE)
            if MRI_MODEL_PATH.exists():
                self.mri_model.load_state_dict(torch.load(MRI_MODEL_PATH, map_location=DEVICE))
                self.mri_model.eval()
                self.mri_loaded = True
                print(f"✅ Brain MRI PyTorch model loaded successfully from {MRI_MODEL_PATH}")
            else:
                print(f"⚠️ Brain MRI model file missing at {MRI_MODEL_PATH}")
        except Exception as e:
            print(f"❌ Failed to load Brain MRI PyTorch model: {e}")

        # Load Scikit-Learn Stroke Risk Stacking Ensemble model & preprocessor
        try:
            if STROKE_MODEL_PATH.exists() and STROKE_PREPROC_PATH.exists():
                self.stroke_model = joblib.load(STROKE_MODEL_PATH)
                self.stroke_preprocessor = joblib.load(STROKE_PREPROC_PATH)
                self.stroke_loaded = True
                print("✅ Stroke Risk Stacking Ensemble & Preprocessor loaded successfully.")
            else:
                print(f"⚠️ Stroke model or preprocessor file missing at {STROKE_MODEL_PATH} / {STROKE_PREPROC_PATH}")
        except Exception as e:
            print(f"❌ Failed to load Stroke Risk Ensemble model: {e}")

        # Load Registry metadata if available
        if REGISTRY_PATH.exists():
            try:
                with open(REGISTRY_PATH, 'r') as f:
                    self.registry_data = json.load(f)
            except Exception as e:
                print(f"⚠️ Could not load registry metadata: {e}")

model_container = ModelContainer()
