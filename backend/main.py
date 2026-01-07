import os
import cv2
import uvicorn
import shutil
import torch
import numpy as np
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from realesrgan import RealESRGANer
from basicsr.archs.rrdbnet_arch import RRDBNet

app = FastAPI(title="Restorasi Foto Lama API")

# --- KONFIGURASI GPU ---
# Cek ketersediaan GPU NVIDIA
if torch.cuda.is_available():
    device = torch.device('cuda')
    print(f"✅ GPU Terdeteksi: {torch.cuda.get_device_name(0)}")
else:
    device = torch.device('cpu')
    print("⚠️ GPU tidak ditemukan. Menggunakan CPU (akan lebih lambat).")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "static/uploads"
RESULTS_DIR = "static/results"
os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(RESULTS_DIR, exist_ok=True)

app.mount("/static", StaticFiles(directory="static"), name="static")

# --- LOAD MODEL ---
# Kita tetap menggunakan model x4plus. 
# Jika user minta 2x, library akan otomatis resize hasil 4x ke 2x.
model = RRDBNet(num_in_ch=3, num_out_ch=3, num_feat=64, num_block=23, num_grow_ch=32, scale=4)

upsampler = RealESRGANer(
    scale=4,
    model_path='https://github.com/xinntao/Real-ESRGAN/releases/download/v0.1.0/RealESRGAN_x4plus.pth',
    model=model,
    tile=0,
    tile_pad=10,
    pre_pad=0,
    half=True if torch.cuda.is_available() else False, # Gunakan FP16 jika ada GPU agar lebih cepat
    device=device # Explicitly set device (CPU/GPU)
)

@app.get("/")
def read_root():
    return {"message": "API Restorasi Foto Aktif", "device": str(device)}

# --- ENDPOINT UTAMA ---
@app.post("/restore")
async def restore_image(
    file: UploadFile = File(...), 
    scale: int = Form(...) # Menerima input angka dari form
):
    try:
        # Validasi Scale
        if scale not in [2, 4]:
            raise HTTPException(status_code=400, detail="Scale harus 2 atau 4")

        # 1. Simpan File Upload
        file_location = f"{UPLOAD_DIR}/{file.filename}"
        with open(file_location, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        # 2. Baca Gambar dengan OpenCV
        img = cv2.imread(file_location, cv2.IMREAD_COLOR)
        if img is None:
            raise HTTPException(status_code=400, detail="File corrupt atau bukan gambar")

        # 3. Proses Inference
        # Parameter 'outscale' menentukan ukuran output akhir
        output, _ = upsampler.enhance(img, outscale=scale)

        # 4. Simpan Hasil
        filename_no_ext = os.path.splitext(file.filename)[0]
        result_filename = f"{filename_no_ext}_x{scale}_restored.png"
        result_path = f"{RESULTS_DIR}/{result_filename}"
        
        cv2.imwrite(result_path, output)

        return {
            "original_url": f"http://localhost:8000/{file_location}",
            "restored_url": f"http://localhost:8000/{result_path}",
            "scale": scale,
            "device_used": str(device)
        }

    except Exception as e:
        print(f"Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)