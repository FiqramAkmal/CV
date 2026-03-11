# Portfolio Website (React + Flask) siap deploy ke Vercel

Template ini dibuat supaya kamu tinggal:
1. Ganti data di `backend/data/portfolio.json`
2. Ganti gambar di `frontend/public/images`
3. Push ke GitHub lalu deploy di Vercel

## Struktur Proyek
- `frontend/` → React + Vite (UI portfolio)
- `backend/` → Flask API + data JSON
- `api/index.py` → entrypoint serverless Python untuk Vercel

## Cara Edit Konten

### 1) Teks dan link
Edit file: `backend/data/portfolio.json`

Field utama:
- `hero` (nama, role, tagline, foto, link CV)
- `about`
- `skills`
- `projects` (title, description, image, tech, demoUrl, repoUrl)
- `contact`

### 2) Gambar
- Simpan file gambar di folder `frontend/public/images/`
- Update path pada JSON, contoh:
  - `/images/profile.jpg`
  - `/images/project-1.jpg`

> Placeholder bawaan memakai format `.svg` agar tetap langsung tampil tanpa aset tambahan.

## Jalankan Lokal

### Backend (Flask)
```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python backend/app.py
```
Backend aktif di: `http://127.0.0.1:5000`

### Frontend (React)
```bash
cd frontend
npm install
npm run dev
```
Frontend aktif di: `http://127.0.0.1:5173`

`vite.config.js` sudah dikonfigurasi proxy `/api` ke backend lokal, jadi tidak wajib set `VITE_API_BASE` saat development.

## Deploy ke Vercel
1. Push project ke GitHub
2. Import repo di Vercel
3. Vercel akan membaca `vercel.json`
4. Deploy

Setelah deploy:
- UI di root domain
- API di `/api/portfolio`

## Catatan
Jika kamu punya domain custom, tinggal hubungkan di dashboard Vercel setelah deployment selesai.
