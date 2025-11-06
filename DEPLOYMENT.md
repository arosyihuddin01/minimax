# Deployment Guide - AI Trading Platform

## Requirement Check

### ✅ Backend (Supabase) - COMPLETED
- [x] Database schema (8 tables) created
- [x] RLS policies configured
- [x] Indexes untuk performance
- [x] Auto-triggers untuk timestamps
- [x] Authentication setup

### ✅ Frontend - COMPLETED
- [x] Next.js 16 dengan App Router
- [x] TailwindCSS v4 dengan design tokens
- [x] 8 pages implemented:
  - Authentication (Sign In/Sign Up)
  - Dashboard
  - Trading Agents
  - Market Monitoring
  - Trading History
  - LLM Providers
  - Settings
- [x] Protected routes
- [x] State management dengan Zustand
- [x] Supabase client integration

### Environment Requirements
- **Node.js**: >=20.9.0 (CRITICAL)
- **npm** or **pnpm**: Latest version

## Manual Deployment Steps

### 1. Install Dependencies
```bash
cd /workspace/ai-trading-platform
npm install
```

### 2. Environment Setup

#### 2.1 Copy Environment Template
```bash
# Copy template ke .env.local
cp .env.template .env.local
```

#### 2.2 Update Environment Variables
Edit `.env.local` dengan nilai yang benar:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://qopxlwhyfggwwplrtvoj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Google OAuth Configuration (REQUIRED untuk production)
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
NEXT_PUBLIC_OAUTH_REDIRECT_URL=https://yourdomain.com/auth/callback
NEXT_PUBLIC_APP_URL=https://yourdomain.com

# Security
NEXTAUTH_SECRET=your_super_secret_key_minimum_32_characters_here
NEXT_PUBLIC_ALLOWED_ORIGINS=https://yourdomain.com
```

#### 2.3 Google OAuth Setup (Required)
**⚠️ CRITICAL: Google OAuth is required for production deployment**

1. **Google Cloud Console Setup**:
   - Enable Google Identity API
   - Create OAuth 2.0 credentials
   - Configure OAuth consent screen
   - Add redirect URIs

2. **Supabase Configuration**:
   - Enable Google provider
   - Add Client ID dan Secret
   - Update Site URL

**📖 Full guide**: [GOOGLE-OAUTH-SETUP.md](./GOOGLE-OAUTH-SETUP.md)

### 3. Build Application
```bash
npm run build
```

Expected output:
```
✓ Compiled successfully
✓ Linting and checking validity of types
✓ Collecting page data
✓ Generating static pages
✓ Finalizing page optimization
```

### 4. Test Locally
```bash
npm start
```

Navigate to: http://localhost:3000

### 5. Deploy to Vercel (Recommended)

#### Via CLI:
```bash
npm install -g vercel
vercel login
vercel --prod
```

#### Via GitHub:
1. Push code ke GitHub
2. Import project di [vercel.com](https://vercel.com)
3. **Add Environment Variables**:
   - Go to Vercel Project → Settings → Environment Variables
   - Add all variables dari `.env.local`:
   ```
   @next_public_supabase_url = https://qopxlwhyfggwwplrtvoj.supabase.co
   @next_public_supabase_anon_key = your_supabase_anon_key
   @next_public_google_client_id = your_google_client_id
   @google_client_secret = your_google_client_secret
   @next_public_oauth_redirect_url = https://yourdomain.com/auth/callback
   @next_public_app_url = https://yourdomain.com
   @nextauth_secret = your_secret_key
   @next_public_allowed_origins = https://yourdomain.com
   ```
4. **Deploy**: Click "Deploy" button

### 6. Deploy Alternatives

#### Netlify:
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=.next
```

#### Railway:
```bash
railway login
railway link
railway up
```

## Post-Deployment Testing

### Test Checklist
- [ ] Sign Up page accessible
- [ ] Sign In works dengan test user
- [ ] **Google OAuth Sign In works** (production requirement)
- [ ] OAuth redirect flow works correctly
- [ ] Dashboard loads dengan stats
- [ ] Agents page shows empty state
- [ ] Market page displays placeholders
- [ ] History page loads
- [ ] LLM Providers page accessible
- [ ] Settings page functional
- [ ] Navigation works between pages
- [ ] Protected routes redirect correctly
- [ ] Sign Out works

### Google OAuth Testing (Production)
- [ ] Test Google OAuth di production domain
- [ ] Verify user data sync between Google dan Supabase
- [ ] Check Supabase Authentication logs
- [ ] Validate all redirect URIs work correctly
- [ ] Test error handling (denied access, invalid credentials)

### Create Test Account
1. Navigate to `/auth/signup`
2. Fill form:
   - Display Name: Test User
   - Email: test@example.com
   - Password: test123456
3. Check Supabase dashboard for new user
4. Test login

### Verify Database
Check Supabase dashboard:
- Tables: 8 tables created
- RLS: Policies active
- Auth: Users table populated

## Troubleshooting

### Issue: Node Version Error
**Error**: `Node.js version ">=20.9.0" is required`
**Solution**: Update Node.js to version 20+
```bash
nvm install 20
nvm use 20
```

### Issue: Build Fails
**Check**:
1. All dependencies installed?
2. Environment variables set?
3. TypeScript errors?

**Fix**:
```bash
rm -rf node_modules .next
npm install
npm run build
```

### Issue: Supabase Connection Error
**Check**:
1. Environment variables correct?
2. Supabase project active?
3. RLS policies configured?

**Fix**: Verify `.env.local` dan check Supabase dashboard

### Issue: Authentication Not Working
**Check**:
1. Supabase Auth enabled?
2. Email provider configured?
3. Redirect URLs set?

**Fix**: Add redirect URLs in Supabase dashboard:
- http://localhost:3000/**
- https://your-domain.vercel.app/**

## Production Optimization

### Performance
- [ ] Enable Next.js Image Optimization
- [ ] Configure caching headers
- [ ] Implement lazy loading
- [ ] Add loading states

### Security
- [ ] Rate limiting untuk API calls
- [ ] Input validation
- [ ] XSS protection
- [ ] CSRF tokens
- [ ] Secure API keys encryption

### Monitoring
- [ ] Setup error tracking (Sentry)
- [ ] Analytics (Google Analytics / Vercel Analytics)
- [ ] Performance monitoring
- [ ] Uptime monitoring

## Next Steps

1. **Deploy aplikasi** dengan Node 20+ environment
2. **Test semua features** thoroughly
3. **Integrate real market data** (Binance WebSocket)
4. **Implement chart libraries** (TradingView)
5. **Add edge functions** untuk market processing
6. **Enable real-time subscriptions** dari Supabase

## Support

Jika mengalami masalah deployment, check:
1. Build logs untuk errors
2. Browser console untuk client errors
3. Supabase logs untuk backend errors
4. Network tab untuk API call failures

---

**Status**: ✅ Application ready for deployment dengan Node >=20.9.0
**Estimated Build Time**: 2-3 minutes
**Estimated Deploy Time**: 5-10 minutes
