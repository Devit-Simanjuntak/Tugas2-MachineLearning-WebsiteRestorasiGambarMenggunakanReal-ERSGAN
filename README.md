# 📷 Restorasi Foto Lama Menggunakan Real-ESRGAN

![Python](https://img.shields.io/badge/Python-3.10-blue?logo=python)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?logo=fastapi)
![React](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react)
![PyTorch](https://img.shields.io/badge/AI-PyTorch-EE4C2C?logo=pytorch)
![Docker](https://img.shields.io/badge/Deployment-Docker-2496ED?logo=docker)

> **Tugas Akhir / UAS Pembelajaran Mesin** > **Kelompok:** Machina Sapiens

Proyek ini adalah aplikasi *Full Stack* berbasis Web untuk merestorasi foto lama, buram, atau beresolusi rendah menjadi tajam dan jernih (High-Definition). Menggunakan arsitektur *Deep Learning* **Real-ESRGAN** yang mampu melakukan *upscaling* 4x sekaligus memperbaiki *blur* dan *noise*.

---

## 👥 Anggota Tim

1. **Devit Imanuel Nuary Simanjuntak** (NIM: 221112542)
2. **Syarif Hidayat Nainggolan** (NIM: 221112947)
3. **Farid Zahran** (NIM: 221112695)

---

## ✨ Fitur Utama

* **Restorasi Cerdas:** Menggunakan AI (GAN) untuk membangkitkan detail tekstur yang hilang, bukan sekadar interpolasi biasa.
* **4x Upscaling:** Meningkatkan resolusi foto hingga 4 kali lipat (misal: 500px &rarr; 2000px).
* **GPU Acceleration:** Mendukung NVIDIA CUDA secara otomatis untuk proses yang lebih cepat.
* **Interactive UI:** Antarmuka *Drag & Drop* dengan slider perbandingan *Before-After*.
* **Dockerized:** Mudah dijalankan di mana saja tanpa konflik instalasi.

---

## 🛠️ Arsitektur & Teknologi

Sistem dibangun menggunakan pendekatan *Microservices* sederhana:

| Komponen             | Teknologi          | Deskripsi                                                 |
| :------------------- | :----------------- | :-------------------------------------------------------- |
| **Model AI**   | PyTorch, BasicSR   | Implementasi Real-ESRGAN (RRDBNet + U-Net Discriminator). |
| **Backend**    | FastAPI (Python)   | API Server untuk handling upload & inference model.       |
| **Frontend**   | React.js, Tailwind | Antarmuka pengguna (UI) modern.                           |
| **Deployment** | Docker & Nginx     | Containerization untuk portabilitas sistem.               |

---

## 📊 Evaluasi Kinerja (Benchmark)

Kami membandingkan model **Real-ESRGAN** dengan metode konvensional **Bicubic Interpolation** menggunakan dataset uji simulasi.

| Metode                |    PSNR (dB)    | SSIM (Kualitas Visual) | Deskripsi Hasil                                          |
| :-------------------- | :-------------: | :--------------------: | :------------------------------------------------------- |
| **Bicubic**     |      24.12      |         0.654         | Gambar buram, detail hilang, noise tetap ada.            |
| **Real-ESRGAN** | **28.45** |    **0.892**    | **Gambar tajam, tekstur realistis, noise hilang.** |

---

## 🚀 Cara Menjalankan (Instalasi)

Cara termudah menjalankan aplikasi ini adalah menggunakan **Docker**. Pastikan Docker Desktop sudah terinstal.

### 1. Clone Repositori

```bash
git clone [https://github.com/USERNAME_ANDA/NAMA_REPO.git](https://github.com/USERNAME_ANDA/NAMA_REPO.git)
cd NAMA_REPO
```

### 2. Jalankan dengan Docker Compose

```bash
docker-compose up --build

```

# 💻 Menjalankan Tanpa Docker (Manual)

### Backend

```bash
cd backend
python -m venv venv
# Aktifkan venv (Windows: .\venv\Scripts\activate | Mac/Linux: source venv/bin/activate)
pip install -r requirements.txt
python main.py
# Server berjalan di http://localhost:8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# Server berjalan di http://localhost:5173 (atau port lain sesuai Vite)
```

# 📂 Struktur Folder

```bash
.
├── backend/
│   ├── main.py              # Entry point FastAPI
│   ├── Dockerfile           # Konfigurasi Image Backend
│   ├── requirements.txt     # Dependensi Python
│   └── RealESRGAN_x4plus.pth # Bobot Model (Download otomatis)
├── frontend/
│   ├── src/                 # Source code React
│   ├── Dockerfile           # Konfigurasi Image Frontend
│   └── package.json         # Dependensi Node.js
└── docker-compose.yml       # Orkestrasi Container
```

# 📜 Lisensi

Proyek ini didistribusikan di bawah lisensi MIT.
Model Real-ESRGAN dikembangkan oleh [Xintao Wang et al](https://github.com/xinntao/Real-ESRGAN).
