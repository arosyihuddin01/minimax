# CORS Configuration untuk Google OAuth

File ini menjelaskan konfigurasi CORS yang diperlukan untuk Google OAuth di AI Trading Platform.

## CORS Configuration

### 1. Next.js API Routes
CORS headers sudah dikonfigurasi di `vercel.json`:

```json
{
  "source": "/api/auth/(.*)",
  "headers": [
    {
      "key": "Access-Control-Allow-Origin",
      "value": "${NEXT_PUBLIC_ALLOWED_ORIGINS}"
    },
    {
      "key": "Access-Control-Allow-Methods",
      "value": "GET, POST, PUT, DELETE, OPTIONS"
    },
    {
      "key": "Access-Control-Allow-Headers", 
      "value": "X-Requested-With, Content-Type, Authorization"
    },
    {
      "key": "Access-Control-Max-Age",
      "value": "86400"
    }
  ]
}
```

### 2. Environment Variables

#### Development
```env
NEXT_PUBLIC_ALLOWED_ORIGINS=http://localhost:3000
```

#### Production
```env
NEXT_PUBLIC_ALLOWED_ORIGINS=https://yourdomain.com
```

#### Multiple Domains (if needed)
```env
NEXT_PUBLIC_ALLOWED_ORIGINS=https://domain1.com,https://domain2.com
```

## OAuth Flow CORS Requirements

### 1. Authorization Request
- **URL**: `POST /auth/v1/authorize`
- **Headers**: 
  ```
  Content-Type: application/json
  Origin: https://localhost:3000
  ```
- **CORS**: Allow preflight OPTIONS request

### 2. OAuth Callback
- **URL**: `GET /auth/callback`
- **Headers**:
  ```
  Origin: https://yourdomain.com
  ```
- **Requirements**: 
  - No CORS issues
  - Secure cookie handling
  - Proper redirect handling

### 3. Session Management
- **URL**: `GET /auth/v1/session`
- **Headers**:
  ```
  Authorization: Bearer <token>
  Origin: https://yourdomain.com
  ```

## Security Considerations

### 1. Origin Validation
```typescript
// Validate origin di API routes
const allowedOrigins = process.env.NEXT_PUBLIC_ALLOWED_ORIGINS?.split(',') || [];
const origin = req.headers.origin;

if (!allowedOrigins.includes(origin)) {
  return new Response('Unauthorized', { status: 403 });
}
```

### 2. Credential Handling
- Cookies harus设置为 `SameSite=None` dan `Secure` untuk cross-origin
- Authorization headers harus properly validated
- CSRF protection untuk state parameter

### 3. Production Requirements
- HTTPS only untuk production
- Strict origin validation
- Proper error handling
- No wildcard origins (`*`)

## Troubleshooting CORS Issues

### 1. "No 'Access-Control-Allow-Origin' header"
**Problem**: CORS headers missing
**Solution**:
- Check `NEXT_PUBLIC_ALLOWED_ORIGINS` environment variable
- Verify origin exact match (no trailing slash)
- Restart development server

### 2. Preflight request fails
**Problem**: OPTIONS request blocked
**Solution**:
- Check API route CORS configuration
- Verify headers are properly set
- Check network tab in browser dev tools

### 3. Cookies not sent
**Problem**: Cross-origin cookie issues
**Solution**:
- Check cookie settings: `SameSite=None, Secure`
- Verify domain dan path settings
- Check HTTPS requirement

## Environment-specific Configuration

### Development
```env
NEXT_PUBLIC_ALLOWED_ORIGINS=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_OAUTH_REDIRECT_URL=http://localhost:3000/auth/callback
```

### Staging
```env
NEXT_PUBLIC_ALLOWED_ORIGINS=https://staging.yourdomain.com
NEXT_PUBLIC_APP_URL=https://staging.yourdomain.com
NEXT_PUBLIC_OAUTH_REDIRECT_URL=https://staging.yourdomain.com/auth/callback
```

### Production
```env
NEXT_PUBLIC_ALLOWED_ORIGINS=https://yourdomain.com
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NEXT_PUBLIC_OAUTH_REDIRECT_URL=https://yourdomain.com/auth/callback
```

## Supabase CORS Configuration

### 1. Supabase Dashboard
1. Go to Authentication → Settings
2. Update Site URL
3. Add Redirect URLs
4. Configure CORS origins (if available)

### 2. Database CORS
Supabase handles database CORS automatically.
For Edge Functions, set CORS headers:

```typescript
// supabase/functions/my-function/index.ts
Deno.serve(async (req) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
  };

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  // Function logic here
});
```

## Testing CORS

### 1. Browser Dev Tools
```javascript
// Network tab - check headers
// Application tab - check cookies dan localStorage
// Console - check for CORS errors
```

### 2. Command Line Testing
```bash
# Test authorization endpoint
curl -X POST "https://yourdomain.com/api/auth/authorize" \
  -H "Content-Type: application/json" \
  -H "Origin: https://yourdomain.com" \
  -d '{"...": "..."}' \
  -v

# Test preflight request
curl -X OPTIONS "https://yourdomain.com/api/auth/authorize" \
  -H "Origin: https://yourdomain.com" \
  -H "Access-Control-Request-Method: POST" \
  -H "Access-Control-Request-Headers: Content-Type" \
  -v
```

## Security Checklist

- [ ] All origins explicitly defined (no wildcards)
- [ ] HTTPS only untuk production
- [ ] Proper cookie settings
- [ ] CSRF protection implemented
- [ ] State parameter validation
- [ ] Error handling untuk CORS failures
- [ ] Monitoring untuk CORS errors
- [ ] Regular security audits

---

**Last Updated**: 2025-11-06
**Status**: Production Ready