import os
from pathlib import Path
import torch

# Base Directories
APP_DIR = Path(__file__).resolve().parent
AI_DIR = APP_DIR.parent
PROJECT_ROOT = AI_DIR.parent

# Model Paths - Check root models/ first, then models/final/
MODELS_DIR = PROJECT_ROOT / "models"
if (MODELS_DIR / "brain_mri_model.pt").exists():
    MRI_MODEL_PATH = MODELS_DIR / "brain_mri_model.pt"
    STROKE_MODEL_PATH = MODELS_DIR / "stroke_risk_model.joblib"
    STROKE_PREPROC_PATH = MODELS_DIR / "stroke_preprocessor.joblib"
else:
    MRI_MODEL_PATH = MODELS_DIR / "final" / "brain_mri_model.pt"
    STROKE_MODEL_PATH = MODELS_DIR / "final" / "stroke_risk_model.joblib"
    STROKE_PREPROC_PATH = MODELS_DIR / "final" / "stroke_preprocessor.joblib"

REGISTRY_PATH = MODELS_DIR / "registry.json"

# Data Samples Path
DATA_DIR = PROJECT_ROOT / "data"
if (DATA_DIR / "mri" / "positive").exists():
    MRI_POS_DIR = DATA_DIR / "mri" / "positive"
    MRI_NEG_DIR = DATA_DIR / "mri" / "negative"
else:
    MRI_POS_DIR = DATA_DIR / "MR" / "positive_images"
    MRI_NEG_DIR = DATA_DIR / "MR" / "negative_images"

# Hardware Acceleration Setup
if torch.cuda.is_available():
    DEVICE = torch.device("cuda")
elif torch.backends.mps.is_available():
    DEVICE = torch.device("mps")
else:
    DEVICE = torch.device("cpu")

# Metadata
APP_NAME = "Unified Medical AI Inference Service"
VERSION = "1.0.0"
API_PREFIX = "/api/v1"
