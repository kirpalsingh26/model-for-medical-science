import io
import base64
import torch
from PIL import Image
from app.config import DEVICE
from app.preprocessing.mri import preprocess_mri_image
from app.explainability.gradcam import generate_gradcam

def predict_mri_scan(image: Image.Image, model, colormap: str = 'jet'):
    """
    Executes PyTorch inference on Brain MRI scan with Grad-CAM XAI generation.
    """
    if model is None:
        raise RuntimeError("Brain MRI model is not loaded.")

    # Determine device of model
    try:
        model_device = next(model.parameters()).device
    except StopIteration:
        model_device = DEVICE

    preview_img = image.resize((256, 256), Image.Resampling.BILINEAR)
    tensor = preprocess_mri_image(image).to(model_device)

    model.eval()
    with torch.no_grad():
        logits = model(tensor)
        probs = torch.softmax(logits, dim=1)
        prob_positive = float(probs[0, 1].item())

    diagnosis = "Tumor Positive" if prob_positive >= 0.5 else "Normal Negative"
    confidence = prob_positive if prob_positive >= 0.5 else (1.0 - prob_positive)

    target_class = 1 if prob_positive >= 0.5 else 0
    gradcam_res = generate_gradcam(model, tensor, device=model_device, target_class=target_class, colormap_name=colormap)

    buffer = io.BytesIO()
    preview_img.convert("RGB").save(buffer, format="JPEG", quality=90)
    thumb_b64 = base64.b64encode(buffer.getvalue()).decode("utf-8")

    heatmap_b64 = None
    overlay_b64 = None
    bbox = None

    if gradcam_res:
        heatmap_pil = gradcam_res["heatmap_pil"]
        bbox = gradcam_res["bbox"]

        h_io = io.BytesIO()
        heatmap_pil.save(h_io, format="PNG")
        heatmap_b64 = base64.b64encode(h_io.getvalue()).decode("utf-8")

        overlay_pil = Image.blend(preview_img.convert("RGB"), heatmap_pil.convert("RGB"), alpha=0.55)
        o_io = io.BytesIO()
        overlay_pil.save(o_io, format="JPEG", quality=90)
        overlay_b64 = base64.b64encode(o_io.getvalue()).decode("utf-8")

    return {
        "diagnosis": diagnosis,
        "probability": round(prob_positive, 4),
        "confidence": round(confidence, 4),
        "preview_base64": thumb_b64,
        "gradcam_heatmap_base64": heatmap_b64,
        "gradcam_overlay_base64": overlay_b64,
        "localization_roi": bbox,
        "model_architecture": "MedResNet + SE Attention",
        "xai_engine": "Grad-CAM (Layer3 Convolutional Saliency)",
        "num_classes": 2
    }
