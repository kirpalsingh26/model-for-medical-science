import torch
from PIL import Image
import matplotlib
import numpy as np

def generate_gradcam(model, tensor: torch.Tensor, device=None, target_class: int = 1, colormap_name: str = 'jet'):
    """
    Computes Grad-CAM for MedResNet layer3.conv2 and generates RGB heatmap & ROI bounding box.
    """
    if device is None:
        device = next(model.parameters()).device

    activations = []
    gradients = []

    def fwd_hook(module, inp, out):
        activations.append(out)

    def bwd_hook(module, grad_in, grad_out):
        gradients.append(grad_out[0])

    target_layer = model.layer3.conv2
    h_fwd = target_layer.register_forward_hook(fwd_hook)
    h_bwd = target_layer.register_full_backward_hook(bwd_hook)

    model.eval()
    model.zero_grad()

    t_in = tensor.clone().detach().to(device).requires_grad_(True)
    logits = model(t_in)
    
    score = logits[0, target_class]
    score.backward()

    h_fwd.remove()
    h_bwd.remove()

    if not activations or not gradients:
        return None

    act = activations[0].detach()
    grad = gradients[0].detach()

    weights = torch.mean(grad, dim=(2, 3), keepdim=True)
    cam = torch.sum(weights * act, dim=1).squeeze(0)
    cam = torch.relu(cam).cpu().numpy()

    c_min, c_max = np.min(cam), np.max(cam)
    cam_norm = (cam - c_min) / (c_max - c_min) if (c_max - c_min > 1e-7) else np.zeros_like(cam)

    cam_pil = Image.fromarray((cam_norm * 255).astype(np.uint8)).resize((256, 256), Image.Resampling.BILINEAR)
    cam_arr = np.array(cam_pil) / 255.0

    try:
        cmap = matplotlib.colormaps.get(colormap_name, matplotlib.colormaps['jet'])
    except Exception:
        cmap = matplotlib.colormaps['jet']

    heatmap_rgba = cmap(cam_arr)
    heatmap_rgb = (heatmap_rgba[:, :, :3] * 255).astype(np.uint8)
    heatmap_pil = Image.fromarray(heatmap_rgb)

    hot_mask = cam_arr >= 0.55
    y_indices, x_indices = np.where(hot_mask)
    if len(x_indices) > 0:
        bbox = {
            "x_min": round(float(np.min(x_indices)) / 256.0, 3),
            "y_min": round(float(np.min(y_indices)) / 256.0, 3),
            "x_max": round(float(np.max(x_indices)) / 256.0, 3),
            "y_max": round(float(np.max(y_indices)) / 256.0, 3),
            "center_x": round(float(np.mean(x_indices)) / 256.0, 3),
            "center_y": round(float(np.mean(y_indices)) / 256.0, 3),
            "coverage_percent": round((len(x_indices) / (256 * 256)) * 100, 2)
        }
    else:
        bbox = {"x_min": 0.4, "y_min": 0.4, "x_max": 0.6, "y_max": 0.6, "center_x": 0.5, "center_y": 0.5, "coverage_percent": 0.0}

    return {"heatmap_pil": heatmap_pil, "bbox": bbox}
