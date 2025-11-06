# AI Trading Platform - Quick Deployment Guide

## 🚀 Fastest Way to Deploy

### Option 1: Vercel (1-Click Deploy)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
cd ai-trading-platform
vercel
```

3. Follow prompts and your app will be live!

### Option 2: Use Deployment Script

```bash
cd ai-trading-platform
chmod +x deploy.sh
./deploy.sh
```

Select your platform and follow instructions.

### Option 3: Manual Upload

**For Vercel:**
- Visit https://vercel.com
- Click "Add New Project"
- Upload the `ai-trading-platform` folder
- Add environment variables (see below)
- Click "Deploy"

**For Railway:**
- Visit https://railway.app
- Click "New Project"
- Choose "Deploy from GitHub repo" or upload
- Add environment variables
- Deploy automatically starts

## 🔐 Required Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=https://qopxlwhyfggwwplrtvoj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFvcHhsd2h5Zmdnd3dwbHJ0dm9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEwMjQzODYsImV4cCI6MjA2NjYwMDM4Nn0.2kVuuJz9zgfKwQ5z5jj4ZinQZEQOGc6E7-5zCBDjYCs
```

## 📋 Pre-Deployment Checklist

- ✅ Node.js ≥20.9.0 installed
- ✅ Environment variables configured
- ✅ Supabase database setup completed
- ✅ All dependencies installed

## 📚 Full Documentation

See `PANDUAN-DEPLOYMENT.md` for comprehensive deployment guide in Indonesian.

## ⚡ Quick Test Locally

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## 🎯 What's Included

- ✅ 8 fully functional pages
- ✅ Supabase authentication
- ✅ Database with RLS policies
- ✅ Dark mode professional UI
- ✅ Responsive design
- ✅ TypeScript + Next.js 16
- ✅ Ready for production deployment

## 🐛 Troubleshooting

**Node version error?**
```bash
nvm install 20
nvm use 20
```

**Build fails?**
```bash
rm -rf node_modules package-lock.json .next
npm install
npm run build
```

**Can't connect to Supabase?**
- Check environment variables are set correctly
- Verify Supabase URL is accessible

---

🎉 **Your app is ready to deploy!** Choose your platform and go live in minutes.
