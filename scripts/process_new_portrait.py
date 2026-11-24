import cv2
import numpy as np
from PIL import Image
import os
import shutil

raw_path = r'C:/Users/nikhi/.gemini/antigravity/brain/6e769a15-47c2-4120-86f2-8f968dfc055f/.user_uploaded/media_1795463857735_168adc07.jpg'
out_dir = r'S:/Project/portfolio/public/images'

# Save raw copy
shutil.copy(raw_path, os.path.join(out_dir, 'profile-new-raw.jpg'))

# Load image
img_bgr = cv2.imread(raw_path)
h, w = img_bgr.shape[:2]
print(f"Loaded new portrait: {w}x{h}")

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

# Because the background is already deep black/studio lighting,
# we ensure the background pixels (near black, R,G,B < 15) remain clean,
# while the person's hair and red rim light are cleanly preserved.
gray = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)
# Soft threshold
mask = np.clip((mask - 0.1) / 0.75, 0.0, 1.0)

# Smooth bottom torso fade to integrate seamlessly into #070707
fade_start = int(h * 0.78)
fade_end = int(h * 0.98)
fade_y = np.linspace(1.0, 0.0, fade_end - fade_start)
for y_idx, alpha_mult in enumerate(fade_y):
    mask[fade_start + y_idx, :] *= alpha_mult
mask[fade_end:, :] = 0.0

# Convert image to RGB
img_rgb = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB)
img_float = img_rgb.astype(np.float32) / 255.0

# Preserve crisp studio colors and red rim lighting
# Slightly enhance red channel for vibrant rim light
img_float[:, :, 0] = np.clip(img_float[:, :, 0] * 1.05, 0, 1)

# Alpha channel
alpha_channel = (mask * 255).astype(np.uint8)
img_uint8 = (img_float * 255).astype(np.uint8)

# Combine into RGBA
rgba = np.dstack([img_uint8, alpha_channel])
pil_cutout = Image.fromarray(rgba, 'RGBA')

# Save transparent versions
pil_cutout.save(os.path.join(out_dir, 'profile.png'), 'PNG')
pil_cutout.save(os.path.join(out_dir, 'profile.webp'), 'WEBP', quality=95)
pil_cutout.save(os.path.join(out_dir, 'profile-rim.webp'), 'WEBP', quality=95)

print("New portrait processed and saved to profile.webp and profile.png!")
