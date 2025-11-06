# Panduan Deployment AI Trading Platform

## 🚀 Opsi Deployment

Aplikasi AI Trading Platform sudah siap untuk di-deploy. Berikut adalah 3 opsi deployment yang direkomendasikan:

---

## 1. Vercel (DIREKOMENDASIKAN) ⭐

Vercel adalah platform deployment terbaik untuk Next.js dengan integrasi otomatis.

### Langkah-Langkah:

#### A. Melalui Vercel CLI (Tercepat)

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Masuk ke direktori project
cd ai-trading-platform

# 3. Login ke Vercel
vercel login

# 4. Deploy
vercel

# 5. Ikuti instruksi, lalu set environment variables:
# - NEXT_PUBLIC_SUPABASE_URL
# - NEXT_PUBLIC_SUPABASE_ANON_KEY

# 6. Deploy ke production
vercel --prod
```

#### B. Melalui Vercel Dashboard (Paling Mudah)

1. **Buka** https://vercel.com dan login/signup
2. **Klik** "Add New Project"
3. **Import** project dengan cara:
   - Upload folder `ai-trading-platform` (zip terlebih dahulu)
   - Atau connect ke Git repository jika sudah di push
4. **Configure Project:**
   - Framework Preset: Next.js (otomatis terdeteksi)
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. **Set Environment Variables:**
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://qopxlwhyfggwwplrtvoj.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFvcHhsd2h5Zmdnd3dwbHJ0dm9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEwMjQzODYsImV4cCI6MjA2NjYwMDM4Nn0.2kVuuJz9zgfKwQ5z5jj4ZinQZEQOGc6E7-5zCBDjYCs
   ```
6. **Klik** "Deploy"

**Selesai!** Aplikasi akan live dalam 2-3 menit di URL: `https://[project-name].vercel.app`

---

## 2. Railway 🚂

Railway adalah alternatif yang bagus dengan free tier yang generous.

### Langkah-Langkah:

```bash
# 1. Install Railway CLI
npm i -g @railway/cli

# 2. Login
railway login

# 3. Masuk ke direktori project
cd ai-trading-platform

# 4. Initialize dan deploy
railway init
railway up

# 5. Set environment variables
railway variables set NEXT_PUBLIC_SUPABASE_URL=https://qopxlwhyfggwwplrtvoj.supabase.co
railway variables set NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFvcHhsd2h5Zmdnd3dwbHJ0dm9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEwMjQzODYsImV4cCI6MjA2NjYwMDM4Nn0.2kVuuJz9zgfKwQ5z5jj4ZinQZEQOGc6E7-5zCBDjYCs

# 6. Generate domain
railway domain
```

**Atau via Railway Dashboard:**
1. Buka https://railway.app
2. "New Project" → "Deploy from GitHub repo" atau "Empty Project"
3. Connect repository atau upload file
4. Set environment variables di Settings → Variables
5. Deploy otomatis akan berjalan

---

## 3. Render 🎨

Render menyediakan hosting gratis untuk web apps.

### Langkah-Langkah:

1. **Buka** https://render.com dan signup/login
2. **Klik** "New +" → "Web Service"
3. **Connect** repository atau pilih "Public Git repository"
4. **Configure:**
   - Name: `ai-trading-platform`
   - Environment: `Node`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
5. **Advanced → Environment Variables:**
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://qopxlwhyfggwwplrtvoj.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFvcHhsd2h5Zmdnd3dwbHJ0dm9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEwMjQzODYsImV4cCI6MjA2NjYwMDM4Nn0.2kVuuJz9zgfKwQ5z5jj4ZinQZEQOGc6E7-5zCBDjYCs
   ```
6. **Klik** "Create Web Service"

---

## 4. Build Lokal (Untuk Testing)

Jika Anda punya Node.js ≥20.9.0 di komputer lokal:

```bash
# 1. Masuk ke direktori project
cd ai-trading-platform

# 2. Install dependencies
npm install

# 3. Copy environment variables
cp .env.local .env.local

# 4. Build aplikasi
npm run build

# 5. Start production server
npm start

# Aplikasi akan berjalan di http://localhost:3000
```

---

## 📋 Checklist Pre-Deployment

Sebelum deploy, pastikan:

- ✅ File `.env.local` sudah dikonfigurasi dengan benar
- ✅ Database Supabase sudah setup (8 tables dengan RLS policies)
- ✅ Node.js version ≥20.9.0 (untuk build lokal)
- ✅ Semua dependencies ter-install: `npm install`
- ✅ Tidak ada error di console saat development

---

## 🔐 Environment Variables yang Diperlukan

Untuk semua platform deployment, Anda perlu set 2 environment variables ini:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://qopxlwhyfggwwplrtvoj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFvcHhsd2h5Zmdnd3dwbHJ0dm9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEwMjQzODYsImV4cCI6MjA2NjYwMDM4Nn0.2kVuuJz9zgfKwQ5z5jj4ZinQZEQOGc6E7-5zCBDjYCs
```

⚠️ **PENTING:** Jangan commit `.env.local` ke Git! File ini sudah ada di `.gitignore`.

---

## 🐛 Troubleshooting

### Error: "Node.js version too old"
**Solusi:** Update Node.js ke versi ≥20.9.0
```bash
# Menggunakan nvm
nvm install 20
nvm use 20
```

### Error: "Module not found"
**Solusi:** Install ulang dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: "Build failed"
**Solusi:** Cek error log dan pastikan:
- Semua imports benar
- Tidak ada TypeScript errors
- Environment variables sudah di-set

### Error: "Supabase connection failed"
**Solusi:** Verifikasi environment variables:
```bash
# Test dengan curl
curl https://qopxlwhyfggwwplrtvoj.supabase.co/rest/v1/
```

---

## 📊 Post-Deployment Testing

Setelah deploy berhasil, test fitur-fitur berikut:

1. ✅ **Authentication:**
   - Sign up dengan email baru
   - Sign in dengan akun yang baru dibuat
   - Logout

2. ✅ **Dashboard:**
   - Cek apakah stats ter-load
   - Verifikasi portfolio balance (default $100,000)

3. ✅ **Agents:**
   - Create agent baru
   - Edit agent
   - Toggle agent status (play/pause)

4. ✅ **Market:**
   - Pilih crypto pair (BTC/USDT, ETH/USDT, dll)
   - Cek apakah harga ter-update

5. ✅ **History:**
   - Cek trading history (akan kosong untuk user baru)

6. ✅ **Settings:**
   - Add LLM provider
   - Update user preferences

---

## 🎉 Deployment Selesai!

Setelah deploy berhasil, aplikasi Anda akan tersedia di:

- **Vercel:** `https://[project-name].vercel.app`
- **Railway:** `https://[project-name].up.railway.app`
- **Render:** `https://[project-name].onrender.com`

Untuk custom domain, ikuti dokumentasi masing-masing platform.

---

## 🔗 Resources

- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)
- [Render Docs](https://render.com/docs)
- [Supabase Docs](https://supabase.com/docs)

---

**Need Help?** Cek file `TESTING.md` untuk comprehensive testing guide dan `IMPLEMENTATION-SUMMARY.md` untuk technical details.
