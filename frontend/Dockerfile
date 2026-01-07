# Gunakan base image Python yang ringan
FROM python:3.10-slim

# --- PERBAIKAN DI SINI ---
# Ubah libgl1-mesa-glx menjadi libgl1
RUN apt-get update && apt-get install -y \
    libgl1 \
    libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy requirements dan install dependency
COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# Copy seluruh kode backend ke dalam container
COPY . .

# Buat folder static jika belum ada
RUN mkdir -p static/uploads static/results

# Expose port 8000
EXPOSE 8000

# Perintah untuk menjalankan aplikasi
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]