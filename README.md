# Portfolio Website (React + Flask) untuk Vercel

Template ini dibuat supaya kamu tinggal:
1. Ganti data di `backend/data/portfolio.json`
2. Masukkan gambar ke `frontend/public/images`
3. Deploy ke Vercel

## Struktur

- `frontend/` → React + Vite
- `backend/` → Flask app + data portfolio
- `api/index.py` → entrypoint Flask untuk serverless function Vercel

## Jalankan Lokal

### 1) Backend Flask
```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python backend/app.py
```
Backend aktif di `http://127.0.0.1:5000`.

### 2) Frontend React
```bash
cd frontend
npm install
VITE_API_BASE=http://127.0.0.1:5000 npm run dev
```
Frontend aktif di `http://127.0.0.1:5173`.

## Cara Edit Konten Portfolio

### Data Teks
Edit file `backend/data/portfolio.json`.

### Gambar
- Simpan gambar di `frontend/public/images/`
- Ubah path gambar di JSON, contoh:
  - `"/images/profile.svg"`
  - `"/images/project-1.svg"`

## Deploy ke Vercel

1. Push project ini ke GitHub
2. Import repo di Vercel
3. Vercel otomatis membaca `vercel.json`
4. Deploy

Setelah deploy, endpoint API tersedia di `/api/portfolio`.
