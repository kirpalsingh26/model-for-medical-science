from torchvision import transforms
from PIL import Image
import torch

# Brain MRI Image Preprocessor transform (strictly matching MRIDataset [0.0, 1.0] intensity scaling)
mri_transform = transforms.Compose([
    transforms.Grayscale(num_output_channels=1),
    transforms.Resize((32, 32)),
    transforms.ToTensor()
])

def preprocess_mri_image(pil_image: Image.Image) -> torch.Tensor:
    """
    Transforms PIL image into standard 1x1x32x32 PyTorch Tensor
    """
    return mri_transform(pil_image).unsqueeze(0)
