# Gunakan Python Slim yang ringan
FROM python:3.10-slim

# 1. Install System Dependencies (Git & GL Libraries)
# Git dibutuhkan untuk install basicsr/realesrgan dari source jika perlu
RUN apt-get update && apt-get install -y \
    git \
    libgl1 \
    libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# 2. INSTALL PYTORCH TERLEBIH DAHULU (LAYER TERPISAH)
# Kita menggunakan --index-url khusus CPU/CUDA 11.8 agar mendownload binary yang sudah jadi.
# Ini mencegah proses "Building Wheel" yang bikin macet.
# Download sekitar 2GB, tapi hanya SEKALI saja (Cached).
RUN pip install --no-cache-dir torch torchvision --index-url https://download.pytorch.org/whl/cu118

# 3. Install Basicsr tanpa kompilasi CUDA extension (JIT)
# Ini trik penting agar tidak error saat build docker
ENV BASICSR_EXT=False

# 4. Copy requirements sisa (FastAPI, dll)
COPY requirements.txt .

# 5. Install sisa dependency
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# 6. Copy kode aplikasi
COPY . .

# Buat folder static
RUN mkdir -p static/uploads static/results

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]