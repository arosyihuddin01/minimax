# Panduan Deployment & Testing - AI Trading Platform

## 📋 Status Implementasi

### ✅ Completed (100%)
- [x] Database schema (9 tables dengan RLS policies)
- [x] Authentication (Email/Password + Google OAuth)
- [x] Agents CRUD (Create, Read, Update status, Delete)
- [x] LLM Providers CRUD (Create, Read, Toggle status, Delete)
- [x] UI Components (Button, Card, Skeleton loaders)
- [x] Error handling & validation
- [x] Skeleton loading states
- [x] Dark theme design system
- [x] Responsive layout

### ⏳ Pending
- [ ] Build & Deployment (Node.js version issue di sandbox)
- [ ] Functional testing after deployment
- [ ] Paper trading execution engine (future feature)
- [ ] Real-time market data integration (future feature)

---

## 🚀 Deployment Instructions

### Prasyarat
- Node.js >= 20.9.0 (PENTING!)
- npm atau pnpm
- Git repository (untuk deployment)
- Supabase account (sudah configured)

### Environment Variables
Buat file `.env.local` atau configure di platform deployment:

```bash
# Supabase Configuration (REQUIRED)
NEXT_PUBLIC_SUPABASE_URL=https://qopxlwhyfggwwplrtvoj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFvcHhsd2h5Zmdnd3dwbHJ0dm9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEwMjQzODYsImV4cCI6MjA2NjYwMDM4Nn0.2kVuuJz9zgfKwQ5z5jj4ZinQZEQOGc6E7-5zCBDjYCs

# Google OAuth (OPTIONAL - jika ingin enable Google Sign In)
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

---

## 🌐 Option 1: Vercel (Recommended ⭐)

### Langkah 1: Persiapan
```bash
cd ai-trading-platform

# Install dependencies
pnpm install

# Verify tidak ada error
pnpm build
```

### Langkah 2: Deploy via Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel deploy --prod
```

### Langkah 3: Configure Environment Variables
1. Buka Vercel Dashboard → Project Settings → Environment Variables
2. Tambahkan:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Redeploy jika perlu: `vercel deploy --prod`

### Langkah 4: Verify Deployment
- URL production akan diberikan setelah deploy selesai
- Contoh: `https://ai-trading-platform.vercel.app`
- Test akses halaman signin

---

## 🌊 Option 2: Netlify

### Via Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
cd ai-trading-platform
netlify deploy --prod
```

### Via GitHub Integration
1. Push code ke GitHub repository
2. Login ke Netlify Dashboard
3. "New site from Git" → Select repository
4. Build settings:
   - Build command: `pnpm build` atau `npm run build`
   - Publish directory: `.next`
5. Add environment variables di Site Settings → Environment
6. Deploy

---

## 🚂 Option 3: Railway

### Via Railway CLI
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Deploy
railway up
```

### Via GitHub Integration
1. Push code ke GitHub
2. Login ke Railway Dashboard
3. "New Project" → Deploy from GitHub repo
4. Railway auto-detect Next.js dan configure build
5. Add environment variables di Settings → Variables
6. Deploy otomatis berjalan

---

## 📦 Option 4: Render

### Via Dashboard
1. Push code ke GitHub
2. Login ke Render Dashboard
3. "New" → "Web Service"
4. Connect GitHub repository
5. Configure:
   - **Name**: ai-trading-platform
   - **Environment**: Node
   - **Build Command**: `pnpm install && pnpm build`
   - **Start Command**: `pnpm start`
6. Add environment variables
7. Create Web Service (deploy otomatis)

---

## 🧪 Testing Checklist

### 1. Authentication Testing
```
URL: https://your-deployed-url.com/auth/signin

✅ Test Cases:
1. Sign Up dengan email baru
   - Input: email, password
   - Expected: Redirect ke dashboard setelah signup
   
2. Sign In dengan credentials yang sudah ada
   - Input: email, password dari step 1
   - Expected: Berhasil login, redirect ke dashboard

3. Google OAuth (jika enabled)
   - Click "Lanjutkan dengan Google"
   - Expected: Popup Google login, setelah authorize redirect ke dashboard

4. Forgot Password
   - URL: /auth/forgot-password
   - Input: email terdaftar
   - Expected: Email reset password terkirim (check inbox)

5. Reset Password
   - Click link di email
   - Input: password baru
   - Expected: Password berubah, bisa login dengan password baru

6. Logout
   - Click logout di user menu
   - Expected: Redirect ke signin page
```

### 2. LLM Providers Testing
```
URL: https://your-deployed-url.com/settings/llm-providers

✅ Test Cases:
1. Empty State
   - Expected: Tampil empty state dengan "Belum Ada LLM Provider"

2. Create Provider
   - Click "Tambah Provider"
   - Fill form:
     * Name: "OpenAI GPT-4"
     * Type: OpenAI
     * Base URL: https://api.openai.com/v1
     * API Key: sk-test123 (any string untuk testing)
     * Models: gpt-4, gpt-3.5-turbo
   - Click "Tambah Provider"
   - Expected: Modal close, provider muncul di table

3. Toggle Provider Status
   - Click status badge (Active/Inactive)
   - Expected: Status berubah, badge color berubah

4. Delete Provider (No Dependencies)
   - Click delete button
   - Expected: Confirmation modal muncul
   - Click "Hapus Provider"
   - Expected: Provider terhapus dari list

5. Skeleton Loading
   - Refresh page
   - Expected: Skeleton table animation tampil sebelum data muncul
```

### 3. Trading Agents Testing
```
URL: https://your-deployed-url.com/agents

✅ Test Cases:
1. Empty State
   - Expected: Tampil empty state dengan "Belum Ada Trading Agent"

2. Cannot Create Without Provider
   - Click "Buat Agent Pertama"
   - Expected: Warning "Anda belum memiliki LLM Provider aktif"
   - Button "Buat Agent" disabled

3. Create Agent (After Creating Provider)
   - Go to Settings → LLM Providers → Create provider first
   - Back to Agents page
   - Click "Buat Agent Baru"
   - Fill form:
     * Name: "BTC Scalper Pro"
     * Crypto Pair: BTC/USDT
     * LLM Provider: Select provider yang dibuat
     * Risk %: 2
     * Trading Frequency: Medium
     * Stop Loss %: 5
     * Take Profit %: 10
     * Max Position: 1000
   - Click "Buat Agent"
   - Expected: Modal close, agent card muncul di grid

4. Toggle Agent Status
   - Click "Start" button
   - Expected: Status berubah ke "Active", button berubah ke "Pause"
   - Click "Pause"
   - Expected: Status berubah ke "Paused", button berubah ke "Start"

5. Delete Agent
   - Click delete (trash) button
   - Expected: Confirmation modal dengan agent details
   - Click "Hapus Agent"
   - Expected: Agent terhapus dari grid

6. Skeleton Loading
   - Refresh page
   - Expected: 3 skeleton cards animation tampil sebelum data muncul

7. Provider Dependency Check
   - Go to Settings → LLM Providers
   - Try delete provider yang digunakan agent
   - Expected: Error "Provider ini masih digunakan oleh N agent(s)"
```

### 4. Dashboard & Navigation Testing
```
✅ Test Cases:
1. Dashboard Access
   - URL: https://your-deployed-url.com/dashboard
   - Expected: Dashboard tampil dengan statistics

2. Sidebar Navigation
   - Click "Trading Agents" → redirect ke /agents
   - Click "Market" → redirect ke /market
   - Click "History" → redirect ke /history
   - Click "Settings" → redirect ke /settings

3. User Profile
   - Check user name dan email tampil di header
   - Click profile → logout option tersedia

4. Protected Routes
   - Logout
   - Try access /dashboard directly
   - Expected: Redirect ke /auth/signin

5. Responsive Design
   - Test di desktop (1920x1080)
   - Test di tablet (768x1024)
   - Test di mobile (375x667)
   - Expected: Layout responsive, no horizontal scroll
```

### 5. Visual Quality Testing
```
✅ Checklist:
- [ ] Background color: #101010 (pure black)
- [ ] Card background: #181818 (dark gray)
- [ ] Input fields: #FFF8E1 (cream/light beige)
- [ ] Primary buttons: #3b82f6 (blue)
- [ ] Success indicators: #10b981 (green) untuk profit
- [ ] Error indicators: #ef4444 (red) untuk loss
- [ ] Icons: Lucide React (no emoji)
- [ ] Spacing: Consistent 8pt grid
- [ ] Borders: Subtle gray-800
- [ ] Hover effects: Smooth transitions
- [ ] Loading states: Skeleton animations
```

---

## 🐛 Troubleshooting

### Build Error: Node Version
```
Error: You are using Node.js 18.19.0. For Next.js, Node.js version ">=20.9.0" is required.

Solution:
1. Deploy platform (Vercel/Netlify) otomatis gunakan Node 20+
2. Local: Install Node 20+ via nvm:
   nvm install 20
   nvm use 20
```

### Database Error: Row Level Security
```
Error: new row violates row-level security policy

Solution:
1. Check user sudah login
2. Verify user_id di Supabase auth match dengan user_id di table
3. Check RLS policies di Supabase dashboard
```

### API Error: CORS
```
Error: CORS policy blocked request

Solution:
1. Pastikan NEXT_PUBLIC_SUPABASE_URL benar
2. Check Supabase dashboard → API Settings → CORS allowed origins
3. Add production URL ke allowed origins
```

### Empty Data / Not Loading
```
Problem: Skeleton loading forever, data tidak muncul

Debug Steps:
1. Open browser console (F12)
2. Check error messages
3. Verify session: Check localStorage untuk 'sb-*' keys
4. Re-login jika session expired
5. Check network tab untuk failed API calls
```

---

## ✅ Acceptance Criteria

Aplikasi dianggap berhasil di-deploy jika:

1. ✅ Bisa akses halaman Sign In
2. ✅ Sign Up berhasil membuat account baru
3. ✅ Sign In redirect ke dashboard
4. ✅ Bisa create LLM Provider
5. ✅ Bisa create Trading Agent (after creating provider)
6. ✅ Bisa toggle agent status (start/pause)
7. ✅ Bisa delete agent
8. ✅ Bisa toggle provider status
9. ✅ Bisa delete provider (dengan validation)
10. ✅ Skeleton loading tampil saat fetch data
11. ✅ No console errors (kecuali warning yang expected)
12. ✅ Responsive di mobile/tablet/desktop

---

## 📝 Post-Deployment Notes

Setelah deployment berhasil, dokumentasikan:
- Production URL
- Hasil testing (pass/fail untuk setiap test case)
- Known issues (jika ada)
- Performance metrics (load time, etc.)

### Example Test Report
```
Deployment URL: https://ai-trading-platform.vercel.app
Deploy Date: 2025-11-06
Test Status: ✅ All Passed

Test Results:
✅ Authentication (5/5 tests passed)
✅ LLM Providers (5/5 tests passed)
✅ Trading Agents (7/7 tests passed)
✅ Navigation (5/5 tests passed)
✅ Visual Quality (10/10 checks passed)

Total: 32/32 tests passed (100%)

Issues Found: None
Performance: Average page load < 2s
```

---

## 🔄 Re-deployment After Bug Fixes

Jika ada bug yang perlu di-fix:

1. Fix code locally
2. Test locally (jika Node 20+ tersedia)
3. Commit & push ke Git
4. Platform akan auto-deploy (jika setup CI/CD)
5. Atau manual re-deploy via CLI
6. Re-test affected features only (tidak perlu test ulang semua)

---

## 📞 Support

Jika ada masalah saat deployment atau testing:

1. Check error di browser console (F12)
2. Check deployment logs di platform dashboard
3. Check Supabase logs untuk database errors
4. Review `test-progress.md` untuk test cases detail
5. Contact developer untuk assistance

---

**Last Updated**: 2025-11-06 18:30:00
**Version**: 1.0.0
**Status**: Ready for Deployment ✅
