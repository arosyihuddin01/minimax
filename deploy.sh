#!/bin/bash

# Script Deploy Otomatis untuk AI Trading Platform
# Mendukung: Vercel, Railway, Render

set -e

echo "🚀 AI Trading Platform - Deployment Script"
echo "=========================================="
echo ""

# Warna untuk output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Cek Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
    echo -e "${RED}❌ Error: Node.js version harus ≥20.9.0${NC}"
    echo -e "${YELLOW}Current version: $(node -v)${NC}"
    echo ""
    echo "Install Node.js 20+:"
    echo "  - Download: https://nodejs.org/"
    echo "  - Atau gunakan nvm: nvm install 20 && nvm use 20"
    exit 1
fi

echo -e "${GREEN}✓ Node.js version OK: $(node -v)${NC}"

# Cek apakah .env.local ada
if [ ! -f ".env.local" ]; then
    echo -e "${RED}❌ Error: File .env.local tidak ditemukan${NC}"
    echo ""
    echo "Buat file .env.local dengan isi:"
    echo "NEXT_PUBLIC_SUPABASE_URL=https://qopxlwhyfggwwplrtvoj.supabase.co"
    echo "NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    exit 1
fi

echo -e "${GREEN}✓ Environment variables OK${NC}"

# Pilih platform deployment
echo ""
echo "Pilih platform deployment:"
echo "1) Vercel (Recommended)"
echo "2) Railway"
echo "3) Render"
echo "4) Build Lokal saja"
echo ""
read -p "Masukkan pilihan (1-4): " PLATFORM

case $PLATFORM in
    1)
        echo ""
        echo "📦 Deploying ke Vercel..."
        
        # Cek apakah Vercel CLI sudah terinstall
        if ! command -v vercel &> /dev/null; then
            echo "Installing Vercel CLI..."
            npm i -g vercel
        fi
        
        echo "Login ke Vercel..."
        vercel login
        
        echo "Deploying..."
        vercel --prod
        
        echo ""
        echo -e "${GREEN}✅ Deployment ke Vercel selesai!${NC}"
        echo "Jangan lupa set environment variables di Vercel dashboard:"
        echo "  - NEXT_PUBLIC_SUPABASE_URL"
        echo "  - NEXT_PUBLIC_SUPABASE_ANON_KEY"
        ;;
        
    2)
        echo ""
        echo "🚂 Deploying ke Railway..."
        
        # Cek apakah Railway CLI sudah terinstall
        if ! command -v railway &> /dev/null; then
            echo "Installing Railway CLI..."
            npm i -g @railway/cli
        fi
        
        echo "Login ke Railway..."
        railway login
        
        echo "Initializing project..."
        railway init
        
        echo "Uploading..."
        railway up
        
        echo "Setting environment variables..."
        source .env.local
        railway variables set NEXT_PUBLIC_SUPABASE_URL=$NEXT_PUBLIC_SUPABASE_URL
        railway variables set NEXT_PUBLIC_SUPABASE_ANON_KEY=$NEXT_PUBLIC_SUPABASE_ANON_KEY
        
        echo "Generating domain..."
        railway domain
        
        echo ""
        echo -e "${GREEN}✅ Deployment ke Railway selesai!${NC}"
        ;;
        
    3)
        echo ""
        echo "🎨 Untuk Render, ikuti langkah manual:"
        echo "1. Buka https://render.com"
        echo "2. New + → Web Service"
        echo "3. Connect repository atau Public Git repository"
        echo "4. Build Command: npm install && npm run build"
        echo "5. Start Command: npm start"
        echo "6. Set environment variables di dashboard"
        echo ""
        echo "Untuk persiapan, saya akan build project terlebih dahulu..."
        npm install
        npm run build
        echo ""
        echo -e "${GREEN}✅ Build selesai! Siap untuk di-upload ke Render${NC}"
        ;;
        
    4)
        echo ""
        echo "🔨 Building aplikasi untuk lokal..."
        
        echo "Installing dependencies..."
        npm install
        
        echo "Building..."
        npm run build
        
        echo ""
        echo -e "${GREEN}✅ Build selesai!${NC}"
        echo ""
        echo "Untuk menjalankan aplikasi:"
        echo "  npm start"
        echo ""
        echo "Aplikasi akan berjalan di: http://localhost:3000"
        ;;
        
    *)
        echo -e "${RED}❌ Pilihan tidak valid${NC}"
        exit 1
        ;;
esac

echo ""
echo "=========================================="
echo "🎉 Selesai!"
echo ""
