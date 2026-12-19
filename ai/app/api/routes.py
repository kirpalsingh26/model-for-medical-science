import io
import base64
from typing import Optional
from pathlib import Path

from fastapi import APIRouter, File, UploadFile, Form, HTTPException, Query
from fastapi.responses import FileResponse
from PIL import Image

from app.config import (
    DEVICE, APP_NAME, VERSION, MRI_POS_DIR, MRI_NEG_DIR, PROJECT_ROOT
)
from app.models.loader import model_container
from app.preprocessing.tabular import StrokeInputSchema
from app.inference.mri import predict_mri_scan
from app.inference.stroke import predict_stroke_risk
from app.explainability.feature_importance import get_stroke_feature_importance

router = APIRouter()

@router.get("/health")
async def health_check():
    return {
        "status": "READY" if (model_container.mri_loaded or model_container.stroke_loaded) else "NOT_READY",
        "service": APP_NAME,
        "version": VERSION,
        "device": str(DEVICE),
        "models": {
            "brain_mri_model": {
                "loaded": model_container.mri_loaded,
                "architecture": "MedResNet + SE Attention"
            },
            "stroke_risk_model": {
                "loaded": model_container.stroke_loaded,
                "architecture": "Stacking Ensemble (RF + ExtraTrees + GradBoost)"
            }
        }
    }

@router.get("/model/info")
async def model_info():
    return {
        "registry": model_container.registry_data.get("models", []),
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
                "model_type": "Stacking Classifier",
                "top_predictors": get_stroke_feature_importance()
            }
        }
    }

@router.get("/samples")
async def list_sample_images():
    samples = []
    if MRI_POS_DIR.exists():
        pos_files = list(MRI_POS_DIR.glob("*.jpg"))[:3] + list(MRI_POS_DIR.glob("*.png"))[:3]
        for p in pos_files:
            rel = p.relative_to(PROJECT_ROOT)
            samples.append({
                "url": f"/api/v1/sample_file?path={rel}",
                "filename": p.name,
                "label": "Tumor Positive"
            })
            
    if MRI_NEG_DIR.exists():
        neg_files = list(MRI_NEG_DIR.glob("*.jpg"))[:3] + list(MRI_NEG_DIR.glob("*.png"))[:3]
        for p in neg_files:
            rel = p.relative_to(PROJECT_ROOT)
            samples.append({
                "url": f"/api/v1/sample_file?path={rel}",
                "filename": p.name,
                "label": "Normal Negative"
            })

    return {"samples": samples}

@router.get("/sample_file")
async def serve_sample_file(path: str = Query(...)):
    target_path = (PROJECT_ROOT / path).resolve()
    # Security check against path traversal
    if not str(target_path).startswith(str(PROJECT_ROOT)):
        raise HTTPException(status_code=403, detail="Forbidden path")
    if not target_path.exists():
        raise HTTPException(status_code=404, detail="Sample image not found")
    return FileResponse(target_path)

@router.post("/predict/mri")
async def predict_mri(file: Optional[UploadFile] = File(None), sample_url: Optional[str] = Form(None)):
    image = None

    if file:
        try:
            contents = await file.read()
            image = Image.open(io.BytesIO(contents)).convert("RGB")
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Invalid image file upload: {str(e)}")
    elif sample_url:
        try:
            if sample_url.startswith("data:image"):
                header, encoded = sample_url.split(",", 1)
                img_data = base64.b64decode(encoded)
                image = Image.open(io.BytesIO(img_data)).convert("RGB")
            elif "path=" in sample_url:
                rel_path = sample_url.split("path=")[-1]
                abs_path = (PROJECT_ROOT / rel_path).resolve()
                if abs_path.exists():
                    image = Image.open(abs_path).convert("RGB")
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Invalid sample image path or payload: {str(e)}")

    if image is None:
        raise HTTPException(status_code=400, detail="No valid image payload or sample file provided.")

    try:
        result = predict_mri_scan(image, model_container.mri_model)
        return {
            "success": True,
            "data": result
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Inference error: {str(e)}")

@router.post("/predict/stroke")
async def predict_stroke(payload: StrokeInputSchema):
    try:
        result = predict_stroke_risk(
            payload, 
            model=model_container.stroke_model, 
            preprocessor=model_container.stroke_preprocessor
        )
        return {
            "success": True,
            "data": result
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Stroke prediction error: {str(e)}")
