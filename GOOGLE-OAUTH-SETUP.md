# Google OAuth Setup Guide

Panduan lengkap untuk mengkonfigurasi Google OAuth Authentication di AI Trading Platform.

## Prerequisites

- Google account
- Supabase project
- Domain untuk production (optional untuk development)

## Step 1: Google Cloud Console Setup

### 1.1 Create Project
1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Click **Select a project** → **New Project**
3. **Project name**: `AI Trading Platform`
4. **Location**: Organization (optional)
5. Click **Create**

### 1.2 Enable APIs
1. Go to **APIs & Services** → **Library**
2. Search dan enable:
   - **Google Identity API** (primary)
   - **Google+ API** (backup - optional)

### 1.3 Configure OAuth Consent Screen
1. Go to **APIs & Services** → **OAuth consent screen**
2. Choose **External** user type
3. **App information**:
   - **App name**: AI Trading Platform
   - **User support email**: your-email@gmail.com
   - **Developer contact**: your-email@gmail.com
4. **Scopes**: Add scopes
   - `userinfo.email`
   - `userinfo.profile`
   - `openid`
5. **Test users**: Add your email untuk development testing
6. Click **Save and Continue**

### 1.4 Create OAuth 2.0 Credentials
1. Go to **APIs & Services** → **Credentials**
2. Click **+ Create Credentials** → **OAuth 2.0 Client ID**
3. **Application type**: Web application
4. **Name**: AI Trading Platform Web Client
5. **Authorized JavaScript origins**:
   ```
   http://localhost:3000
   https://yourdomain.com
   ```
6. **Authorized redirect URIs**:
   ```
   http://localhost:3000/auth/callback
   https://yourdomain.com/auth/callback
   ```
7. Click **Create**
8. **Save Client ID dan Client Secret** - needed untuk environment variables

## Step 2: Supabase OAuth Configuration

### 2.1 Enable Google Provider
1. Login ke [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Go to **Authentication** → **Providers**
4. Find **Google** dan click **Enable**

### 2.2 Configure Google Provider
1. **Client ID**: Paste Google Client ID
2. **Client Secret**: Paste Google Client Secret
3. **Redirect URL**: `https://qopxlwhyfggwwplrtvoj.supabase.co/auth/v1/callback`
4. **Site URL**:
   - Development: `http://localhost:3000`
   - Production: `https://yourdomain.com`
5. **Redirect URLs**:
   - Development: `http://localhost:3000/auth/callback`
   - Production: `https://yourdomain.com/auth/callback`
6. Click **Save**

### 2.3 Update Authentication Settings
1. Go to **Authentication** → **Settings**
2. **Site URL**: `http://localhost:3000` (development) atau `https://yourdomain.com` (production)
3. **Additional Redirect URLs**:
   ```
   http://localhost:3000/auth/callback
   https://yourdomain.com/auth/callback
   ```
4. **Enable email confirmations**: Disable (untuk quick testing)
5. **Enable email change confirmations**: Disable (optional)
6. Click **Save**

## Step 3: Environment Variables

### 3.1 Development Setup
Update `.env.local`:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://qopxlwhyfggwwplrtvoj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Google OAuth Configuration
NEXT_PUBLIC_GOOGLE_CLIENT_ID=123456789-abcdefg.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_OAUTH_REDIRECT_URL=http://localhost:3000/auth/callback
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Security
NEXTAUTH_SECRET=your_super_secret_key_minimum_32_characters
NEXT_PUBLIC_ALLOWED_ORIGINS=http://localhost:3000
```

### 3.2 Generate Secret Key
```bash
# Generate secure secret key
openssl rand -base64 32

# Output: something like: 
# ZXh0cmVtZWx5Q2hhbmdlVGhpc0tleUtleUtleUtleQ==
```

### 3.3 Production Setup
Update di hosting platform (Vercel, Netlify, etc.):

```bash
NEXT_PUBLIC_SUPABASE_URL=https://qopxlwhyfggwwplrtvoj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_production_google_client_id
GOOGLE_CLIENT_SECRET=your_production_google_client_secret
NEXT_PUBLIC_OAUTH_REDIRECT_URL=https://yourdomain.com/auth/callback
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NEXTAUTH_SECRET=your_production_secret_key
NEXT_PUBLIC_ALLOWED_ORIGINS=https://yourdomain.com
```

## Step 4: Vercel Deployment

### 4.1 Add Environment Variables
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add each variable:
   - **Name**: `NEXT_PUBLIC_GOOGLE_CLIENT_ID`
   - **Value**: Your Google Client ID
   - **Environments**: Production, Preview, Development

### 4.2 Vercel Project Settings
Update `vercel.json` sudah includes semua required environment variables.

## Step 5: Testing OAuth Flow

### 5.1 Development Testing
1. Start development server:
   ```bash
   npm run dev
   ```
2. Open [http://localhost:3000/auth/signin](http://localhost:3000/auth/signin)
3. Click **"Sign in with Google"**
4. Complete Google OAuth flow
5. Should redirect back to dashboard

### 5.2 Check Browser Console
```javascript
// Network tab - check OAuth requests
// 1. POST /auth/v1/authorize
// 2. GET /auth/callback
// 3. GET /auth/v1/session

// Application tab - check localStorage
// supabase.auth.token
```

### 5.3 Verify User in Supabase
1. Go to Supabase Dashboard → **Authentication** → **Users**
2. Check if new user created dengan Google provider
3. Verify email dan profile data

## Security Best Practices

### 1. Production Requirements
- **HTTPS only**: OAuth hanya work dengan HTTPS
- **App verification**: Google's verification process untuk production apps
- **Secure redirect URIs**: Hanya allow trusted domains
- **Scope minimization**: Request minimal scopes yang diperlukan

### 2. State Validation
- Implement proper OAuth state parameter validation
- Use `NEXTAUTH_SECRET` untuk signing state tokens
- Clear session after failed OAuth attempts

### 3. CORS Configuration
- Update `NEXT_PUBLIC_ALLOWED_ORIGINS` dengan trusted domains only
- Validate origin di backend requests
- Use proper CORS headers

## Troubleshooting

### Common Error Messages

#### "redirect_uri_mismatch"
- **Cause**: Redirect URI tidak match antara Google Console dan Supabase
- **Fix**: Pastikan exact match di semua places
- **Check**: Google Console → Credentials → Your OAuth Client

#### "access_denied"
- **Cause**: User denied permission atau app not verified
- **Fix**: 
  - Add test users di Google Console (development)
  - Submit untuk app verification (production)
  - Request minimal scopes

#### "invalid_client"
- **Cause**: Client ID atau Secret salah
- **Fix**: Copy credentials dengan teliti, check for extra spaces

#### "unauthorized_client"
- **Cause**: Google+ API not enabled
- **Fix**: Enable Google Identity API di Google Console

### Debug Tools

#### 1. Browser Network Tab
```bash
# Check OAuth flow requests:
# 1. GET /auth/v1/authorize?response_type=code&...
# 2. GET /auth/callback?code=...&state=...
# 3. POST /auth/v1/token?grant_type=authorization_code
```

#### 2. Supabase Logs
```bash
# Go to Supabase Dashboard → Logs
# Check Authentication logs untuk errors
```

#### 3. Google OAuth Playground
- [Google OAuth 2.0 Playground](https://developers.google.com/oauthplayground/)
- Test OAuth flow dan check scopes
- Verify client credentials

## Production Checklist

### Before Going Live
- [ ] Google OAuth consent screen configured
- [ ] App submitted untuk verification (if needed)
- [ ] All redirect URIs updated ke production domain
- [ ] Supabase site URL updated
- [ ] Environment variables set di hosting
- [ ] SSL certificate installed
- [ ] CORS configuration updated
- [ ] Security headers configured
- [ ] OAuth state validation implemented
- [ ] Error handling implemented

### Post-Deployment
- [ ] Test OAuth flow di production domain
- [ ] Monitor Supabase authentication logs
- [ ] Check Google Cloud Console untuk usage metrics
- [ ] Verify user data sync between Google dan Supabase

## Support

- **Google OAuth Issues**: [Google Support](https://support.google.com/cloud/answer/9110914)
- **Supabase Auth Issues**: [Supabase Docs](https://supabase.com/docs/guides/auth/auth-google)
- **App Verification**: [Google App Verification](https://support.google.com/cloud/answer/7454861)

---

**Last Updated**: 2025-11-06
**Version**: 1.0.0