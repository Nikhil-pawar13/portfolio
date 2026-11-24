import cv2
import numpy as np
from PIL import Image, ImageFilter
import os
import shutil

raw_path = r'C:/Users/nikhi/.gemini/antigravity/brain/6e769a15-47c2-4120-86f2-8f968dfc055f/.user_uploaded/media_1795462531978_87ee37ad.jpg'
out_dir = r'S:/Project/portfolio/public/images'

# Save raw copy
shutil.copy(raw_path, os.path.join(out_dir, 'profile-raw.jpg'))

# Load image
img_bgr = cv2.imread(raw_path)
h, w = img_bgr.shape[:2]
print(f"Loaded image: {w}x{h}")

# Load ONNX model
net = cv2.dnn.readNetFromONNX('u2netp.onnx')

# Prepare input for u2netp (320x320)
inp = cv2.resize(img_bgr, (320, 320))
inp = inp.astype(np.float32) / 255.0
mean = np.array([0.485, 0.456, 0.406], dtype=np.float32)
std = np.array([0.229, 0.224, 0.225], dtype=np.float32)
inp = (inp - mean) / std
blob = cv2.dnn.blobFromImage(inp, scalefactor=1.0, size=(320, 320), swapRB=True)

net.setInput(blob)
output_names = net.getUnconnectedOutLayersNames()
preds = net.forward(output_names)
mask = preds[0][0, 0]

# Normalize mask to 0..1
mask = (mask - mask.min()) / (mask.max() - mask.min() + 1e-8)
mask = cv2.resize(mask, (w, h), interpolation=cv2.INTER_CUBIC)

# Soft threshold and clean up
mask = np.clip((mask - 0.15) / 0.7, 0.0, 1.0)
mask = cv2.GaussianBlur(mask, (5, 5), 0)

# Remove the bottom watermark zone ("Galaxy M14 5G" is at the bottom left, below y=950)
# And create a smooth vertical fade at the bottom so the subject merges smoothly into dark #070707
fade_start = int(h * 0.82)
fade_end = int(h * 0.98)
fade_y = np.linspace(1.0, 0.0, fade_end - fade_start)
for y_idx, alpha_mult in enumerate(fade_y):
    mask[fade_start + y_idx, :] *= alpha_mult
mask[fade_end:, :] = 0.0

# Convert image to RGB
img_rgb = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB)

# Color grading for dark editorial look:
# Deepen shadows, enhance subtle red/warm tones, rich contrast
img_float = img_rgb.astype(np.float32) / 255.0

# Contrast curve (S-curve)
# x^1.15 deepens darks, slightly lifts mid-tones
graded = np.power(img_float, 1.1)

# Subtle warm skin tint preservation
graded[:, :, 0] = np.clip(graded[:, :, 0] * 1.04, 0, 1) # R
graded[:, :, 2] = np.clip(graded[:, :, 2] * 0.96, 0, 1) # B

# Convert back to uint8
graded_uint8 = (graded * 255).astype(np.uint8)
alpha_channel = (mask * 255).astype(np.uint8)

# Combine into RGBA
rgba = np.dstack([graded_uint8, alpha_channel])
pil_cutout = Image.fromarray(rgba, 'RGBA')

# Also create a version with subtle red rim glow along the edges
# Erode mask slightly to find the outer edge, create a red glow halo
edge = cv2.Canny((mask * 255).astype(np.uint8), 50, 150)
edge_blur = cv2.GaussianBlur(edge.astype(np.float32) / 255.0, (21, 21), 0)
glow_rgb = np.zeros_like(graded)
glow_rgb[:, :, 0] = 0.85 # Red
glow_rgb[:, :, 1] = 0.12 # Subtle Green
glow_rgb[:, :, 2] = 0.20 # Subtle Blue

# Blend rim light into subject edges
edge_mask_3d = np.dstack([edge_blur * 0.35, edge_blur * 0.05, edge_blur * 0.08])
rim_lit = np.clip(graded + edge_mask_3d * mask[:, :, None], 0, 1)
rim_lit_uint8 = (rim_lit * 255).astype(np.uint8)
rgba_rim = np.dstack([rim_lit_uint8, alpha_channel])
pil_rim = Image.fromarray(rgba_rim, 'RGBA')

# Save outputs
pil_cutout.save(os.path.join(out_dir, 'profile.png'), 'PNG')
pil_cutout.save(os.path.join(out_dir, 'profile.webp'), 'WEBP', quality=95)
pil_rim.save(os.path.join(out_dir, 'profile-rim.webp'), 'WEBP', quality=95)

print("Portrait processing complete! Saved profile.png, profile.webp, profile-rim.webp, profile-raw.jpg")
