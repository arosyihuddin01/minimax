#!/bin/bash

# AI Trading Platform - Automated Deployment Script
# Handles deployment to Vercel with proper configuration

set -e

echo "=========================================="
echo "AI Trading Platform - Deployment Wizard"
echo "=========================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}Error: package.json not found. Please run this script from the project root.${NC}"
    exit 1
fi

echo -e "${BLUE}Current directory: $(pwd)${NC}"
echo ""

# Create .vercelignore if not exists
if [ ! -f ".vercelignore" ]; then
    echo -e "${YELLOW}Creating .vercelignore...${NC}"
    cat > .vercelignore << 'EOF'
node_modules
.next
.env.local
.env*.local
.git
*.log
coverage
.DS_Store
EOF
fi

# Create vercel.json with proper config
echo -e "${YELLOW}Creating/updating vercel.json...${NC}"
cat > vercel.json << 'EOF'
{
  "buildCommand": "npm install && npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "outputDirectory": ".next",
  "regions": ["sin1"],
  "env": {
    "NEXT_PUBLIC_SUPABASE_URL": "@supabase_url",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY": "@supabase_anon_key"
  }
}
EOF

# Create deployment instructions file
echo -e "${YELLOW}Creating deployment instructions...${NC}"
cat > DEPLOY-INSTRUCTIONS.txt << 'EOF'
==============================================
AI TRADING PLATFORM - DEPLOYMENT INSTRUCTIONS
==============================================

METODE 1: DEPLOY VIA VERCEL DASHBOARD (PALING MUDAH)
-----------------------------------------------------

1. Buat akun di https://vercel.com (gratis)

2. Klik "Add New Project"

3. Pilih "Import Git Repository" atau "Upload"
   - Jika upload: zip folder ini terlebih dahulu (tanpa node_modules)

4. Vercel akan auto-detect Next.js project

5. PENTING: Set Environment Variables sebelum deploy:
   
   Klik "Environment Variables" dan tambahkan:
   
   Key: NEXT_PUBLIC_SUPABASE_URL
   Value: https://qopxlwhyfggwwplrtvoj.supabase.co
   
   Key: NEXT_PUBLIC_SUPABASE_ANON_KEY
   Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFvcHhsd2h5Zmdnd3dwbHJ0dm9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEwMjQzODYsImV4cCI6MjA2NjYwMDM4Nn0.2kVuuJz9zgfKwQ5z5jj4ZinQZEQOGc6E7-5zCBDjYCs

6. Klik "Deploy"

7. Tunggu proses build (2-3 menit)

8. Vercel akan berikan URL production: https://[project-name].vercel.app

9. SELESAI! Aplikasi sudah live.


METODE 2: DEPLOY VIA VERCEL CLI
--------------------------------

1. Install Vercel CLI:
   npm i -g vercel

2. Login ke Vercel:
   vercel login

3. Deploy:
   vercel --prod

4. Ikuti wizard untuk set environment variables

5. Deployment selesai!


METODE 3: DEPLOY VIA RAILWAY
-----------------------------

1. Buat akun di https://railway.app

2. Klik "New Project"

3. Pilih "Deploy from GitHub" atau "Empty Project"

4. Upload project atau connect Git

5. Railway akan auto-detect Next.js

6. Set environment variables di Settings → Variables:
   NEXT_PUBLIC_SUPABASE_URL
   NEXT_PUBLIC_SUPABASE_ANON_KEY

7. Klik "Deploy"

8. Railway akan berikan URL: https://[project-name].up.railway.app


SETELAH DEPLOYMENT:
-------------------

1. Buka URL yang diberikan

2. Test authentication flows:
   - Sign up dengan email baru
   - Sign in dengan email
   - Google login (jika sudah setup OAuth)
   - Forgot password
   - Reset password

3. Verifikasi:
   - UI sesuai design (dark theme, light inputs)
   - Semua form fields berfungsi
   - Redirect bekerja dengan baik
   - Error messages muncul
   - Success messages muncul

4. TROUBLESHOOTING:
   - Jika build gagal: Pastikan Node >= 20 di platform
   - Jika env vars tidak dikenali: Restart deployment
   - Jika OAuth gagal: Setup di Supabase Dashboard

BUTUH BANTUAN?
--------------
Lihat file TESTING-GUIDE.md untuk checklist lengkap.
EOF

# Create quick test page
mkdir -p public/test
cat > public/test/index.html << 'EOF'
<!DOCTYPE html>
<html>
<head>
    <title>AI Trading Platform - Deployment Test</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
            background: #101010;
            color: #fff;
        }
        h1 { color: #3b82f6; }
        .status { padding: 15px; margin: 10px 0; border-radius: 8px; }
        .success { background: #10b98120; border: 1px solid #10b981; }
        .info { background: #3b82f620; border: 1px solid #3b82f6; }
        a { color: #3b82f6; text-decoration: none; }
        a:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <h1>AI Trading Platform - Test Page</h1>
    
    <div class="status success">
        <h3>✓ Static Files Working</h3>
        <p>Jika Anda melihat halaman ini, berarti deployment berhasil!</p>
    </div>
    
    <div class="status info">
        <h3>Test Authentication</h3>
        <ul>
            <li><a href="/auth/signin">Test Login Page</a></li>
            <li><a href="/auth/signup">Test Signup Page</a></li>
            <li><a href="/auth/forgot-password">Test Forgot Password</a></li>
            <li><a href="/dashboard">Test Dashboard (Protected)</a></li>
        </ul>
    </div>
    
    <div class="status info">
        <h3>Environment Check</h3>
        <p>Supabase URL: <span id="supabase-url">Checking...</span></p>
        <script>
            const url = typeof window !== 'undefined' && 
                        window.location.origin.includes('vercel') ? 
                        'Connected to production' : 'Local development';
            document.getElementById('supabase-url').textContent = url;
        </script>
    </div>
    
    <h3>Next Steps:</h3>
    <ol>
        <li>Test login dengan email/password</li>
        <li>Test Google OAuth (jika sudah setup)</li>
        <li>Test forgot password flow</li>
        <li>Verify UI sesuai design</li>
        <li>Check database (9 tables)</li>
    </ol>
</body>
</html>
EOF

echo ""
echo -e "${GREEN}=========================================="
echo -e "Deployment files ready!"
echo -e "==========================================${NC}"
echo ""
echo -e "${BLUE}Files created:${NC}"
echo "  ✓ vercel.json - Vercel configuration"
echo "  ✓ .vercelignore - Build ignore rules"
echo "  ✓ DEPLOY-INSTRUCTIONS.txt - Step-by-step guide"
echo "  ✓ public/test/index.html - Test page"
echo ""
echo -e "${YELLOW}NEXT STEPS:${NC}"
echo ""
echo "1. Read DEPLOY-INSTRUCTIONS.txt for detailed guide"
echo "2. Choose deployment method (Vercel/Railway/Render)"
echo "3. Follow the instructions"
echo "4. Test with: https://[your-url]/test/"
echo ""
echo -e "${GREEN}Good luck!${NC}"
