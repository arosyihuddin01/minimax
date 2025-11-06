# Testing Guide - AI Trading Platform

## Persiapan Testing

### 1. Environment Setup
```bash
# Pastikan Node.js >=20.9.0
node --version  # Harus 20.9.0 atau lebih tinggi

# Install dependencies
cd /workspace/ai-trading-platform
npm install

# Set environment variables
cp .env.local.example .env.local
# Edit .env.local dengan Supabase credentials
```

### 2. Build Aplikasi
```bash
npm run build
```

Expected output:
```
✓ Compiled successfully
✓ Linting and checking validity of types    
✓ Collecting page data    
✓ Generating static pages (8/8)
✓ Collecting build traces    
✓ Finalizing page optimization
```

### 3. Start Development Server
```bash
npm run dev
```

Akses: http://localhost:3000

## Test Cases

### A. Authentication Testing

#### Test 1: Sign Up Flow
**Steps:**
1. Navigate ke http://localhost:3000
2. Auto-redirect ke `/auth/signin`
3. Click "Daftar sekarang"
4. Fill form:
   - Display Name: "Test User"
   - Email: test{timestamp}@example.com
   - Password: "test123456"
   - Confirm Password: "test123456"
   - Check "Terms & Conditions"
5. Click "Buat Akun"

**Expected Results:**
- ✅ Form validation berfungsi
- ✅ User ter-create di Supabase Auth
- ✅ Profile ter-create di database
- ✅ Auto-redirect ke `/dashboard`
- ✅ Session tersimpan (tidak logout saat refresh)

#### Test 2: Sign In Flow
**Steps:**
1. Sign out (click logout button di top-right)
2. Navigate ke `/auth/signin`
3. Enter credentials dari Test 1
4. Click "Masuk"

**Expected Results:**
- ✅ Authentication berhasil
- ✅ Redirect ke `/dashboard`
- ✅ User data ter-load

#### Test 3: Protected Routes
**Steps:**
1. Sign out
2. Try access `/dashboard` directly

**Expected Results:**
- ✅ Auto-redirect ke `/auth/signin`

---

### B. Dashboard Testing

#### Test 4: Dashboard Stats Loading
**Steps:**
1. Sign in
2. Navigate ke `/dashboard`
3. Wait for data loading

**Expected Results:**
- ✅ Portfolio value: $100,000.00
- ✅ P&L: $0.00 (0.00%)
- ✅ Active Agents: 0
- ✅ Open Positions: 0
- ✅ BTC price ticker updates (check every 2s)
- ✅ Quick actions links functional

#### Test 5: Real-Time Updates
**Steps:**
1. Stay on dashboard
2. Watch BTC price ticker (top-right)
3. Observe for 10 seconds

**Expected Results:**
- ✅ Price updates setiap 2 detik
- ✅ Percentage change berwarna (green/red)
- ✅ No errors di console

---

### C. Market Monitoring Testing

#### Test 6: Market Page Real-Time Data
**Steps:**
1. Navigate ke `/market`
2. Observe default view (BTC/USDT, 1h timeframe)

**Expected Results:**
- ✅ Current price displayed
- ✅ 24h change dengan color (green=up, red=down)
- ✅ 24h High/Low displayed
- ✅ Live indicator pulse animation
- ✅ Price updates every 2 seconds

#### Test 7: Chart Functionality
**Steps:**
1. On market page
2. Click different timeframes: 1m, 5m, 15m, 1h, 4h, 1D
3. Change crypto pair: ETH/USDT, BNB/USDT, ADA/USDT

**Expected Results:**
- ✅ Chart re-renders untuk each timeframe
- ✅ X-axis labels update (time format changes)
- ✅ Price data updates untuk different pairs
- ✅ Chart smooth animation
- ✅ Tooltip shows correct data on hover

#### Test 8: Chart Interactions
**Steps:**
1. Hover over chart line
2. Move mouse along the line

**Expected Results:**
- ✅ Tooltip follows mouse
- ✅ Shows price dan timestamp
- ✅ Active dot appears on line
- ✅ No lag atau stuttering

---

### D. Trading Agents Testing

#### Test 9: Empty State
**Steps:**
1. Navigate ke `/agents`
2. First time (no agents)

**Expected Results:**
- ✅ Empty state message displayed
- ✅ "Buat Agent Pertama" button visible
- ✅ Icon dan description clear

#### Test 10: Create Agent (Coming Soon)
**Note:** Form implementation akan ditambahkan
**Steps:**
1. Click "Buat Agent Baru"
2. Modal opens (future)

**Expected:** Modal dengan form untuk:
- Agent name
- Crypto pair selection
- LLM provider selection
- Risk management settings

---

### E. Trading History Testing

#### Test 11: Empty History
**Steps:**
1. Navigate ke `/history`
2. First time (no trades)

**Expected Results:**
- ✅ Summary cards show: 0 trades, 0% win rate, $0 P&L
- ✅ Empty state message
- ✅ No errors

#### Test 12: History with Data (Manual Test)
**Steps:**
1. Manually insert test data ke `trading_history` table
2. Refresh `/history`

**Expected Results:**
- ✅ Table displays trades
- ✅ P&L colors correct (green=profit, red=loss)
- ✅ Percentages calculated
- ✅ Timestamps formatted correctly
- ✅ Summary stats updated

---

### F. LLM Providers Testing

#### Test 13: Empty Providers
**Steps:**
1. Navigate ke `/settings/llm-providers`

**Expected Results:**
- ✅ Empty state displayed
- ✅ "Tambah Provider" button visible

#### Test 14: Provider Management (Manual)
**Steps:**
1. Manually insert provider via Supabase dashboard
2. Refresh page

**Expected Results:**
- ✅ Provider listed in table
- ✅ Status badge correct
- ✅ Edit/Delete buttons visible

---

### G. Settings Testing

#### Test 15: Settings Page Load
**Steps:**
1. Navigate ke `/settings`

**Expected Results:**
- ✅ Profile section shows email (read-only)
- ✅ Notification toggles functional
- ✅ Security section accessible
- ✅ API Keys section visible

---

### H. Paper Trading Engine Testing

#### Test 16: Market Data Service
**Steps:**
1. Open browser console
2. Navigate ke `/market`
3. Type: `window.marketData = true` (for debugging)

**Expected Results:**
- ✅ Console logs price updates every 2s
- ✅ No errors
- ✅ Price changes within realistic range (-0.5% to +0.5%)

#### Test 17: Position Monitoring
**Steps:**
1. Manually create position via Supabase:
```sql
INSERT INTO trading_positions (user_id, agent_id, crypto_pair, side, entry_price, current_price, quantity)
VALUES ('your-user-id', 'test-agent-id', 'BTCUSDT', 'buy', 43000, 43000, 0.1);
```
2. Navigate to `/dashboard`
3. Wait 5-10 seconds

**Expected Results:**
- ✅ Position tracked
- ✅ Current price updates automatically
- ✅ Unrealized P&L calculated
- ✅ Dashboard stats reflect position

---

## Performance Testing

### Test 18: Page Load Times
**Metrics:**
- Dashboard: < 1s
- Market (with chart): < 2s
- History: < 1s
- Settings: < 500ms

**Check:**
- Open DevTools > Network
- Disable cache
- Reload pages
- Measure load times

### Test 19: Real-Time Performance
**Steps:**
1. Open `/market` page
2. Let run for 2 minutes
3. Check browser performance

**Expected Results:**
- ✅ Memory usage stable (< 100MB increase)
- ✅ No memory leaks
- ✅ CPU usage reasonable (<5%)
- ✅ Smooth animations

---

## Integration Testing

### Test 20: Database Integration
**Steps:**
1. Check Supabase dashboard
2. Verify RLS policies active
3. Test data access restrictions

**Verification:**
```sql
-- Should work (own data)
SELECT * FROM trading_agents WHERE user_id = 'your-id';

-- Should fail (other's data)
SELECT * FROM trading_agents WHERE user_id = 'different-user-id';
```

### Test 21: Real-Time Subscriptions
**Future Implementation:**
- WebSocket connections
- Live order book updates
- Agent log streaming

---

## Browser Compatibility Testing

### Test 22: Cross-Browser
Test pada:
- ✅ Chrome 120+
- ✅ Firefox 120+
- ✅ Safari 17+
- ✅ Edge 120+

**Check:**
- Layout consistency
- Chart rendering
- Animations
- Real-time updates

### Test 23: Responsive Design
Test pada screen sizes:
- Mobile (375px)
- Tablet (768px)
- Desktop (1920px)

**Check:**
- Navigation collapse on mobile
- Table scroll on mobile
- Chart responsiveness
- Card grid adjustments

---

## Security Testing

### Test 24: Authentication Security
**Steps:**
1. Try access API routes without auth
2. Try manipulate other user's data
3. Check SQL injection protection

**Expected Results:**
- ✅ Protected routes return 401
- ✅ RLS policies block unauthorized access
- ✅ Input sanitization active

### Test 25: XSS Protection
**Steps:**
1. Try inject script in forms:
   ```
   <script>alert('xss')</script>
   ```

**Expected Results:**
- ✅ Scripts escaped/sanitized
- ✅ No alert execution

---

## Error Handling Testing

### Test 26: Network Errors
**Steps:**
1. Open DevTools > Network
2. Enable "Offline" mode
3. Try navigate pages

**Expected Results:**
- ✅ Graceful error messages
- ✅ No app crash
- ✅ Retry mechanism

### Test 27: Invalid Data
**Steps:**
1. Submit forms with invalid data
2. Check validation

**Expected Results:**
- ✅ Clear error messages
- ✅ Field-level validation
- ✅ Submit button disabled when invalid

---

## Deployment Verification

### Test 28: Production Build
**Steps:**
```bash
npm run build
npm start
```

**Check:**
- ✅ Build completes successfully
- ✅ No build errors
- ✅ Production server starts
- ✅ All pages accessible
- ✅ Assets load correctly

### Test 29: Environment Variables
**Steps:**
1. Check `.env.local` loaded
2. Verify Supabase connection

**Expected Results:**
- ✅ NEXT_PUBLIC_* variables accessible
- ✅ Supabase client initialized
- ✅ No hardcoded credentials

---

## Acceptance Criteria Checklist

### ✅ Functional Requirements
- [ ] User dapat sign up dan sign in
- [ ] Dashboard menampilkan real-time stats
- [ ] Market page menampilkan live prices
- [ ] Chart updates dengan smooth animations
- [ ] Trading history ter-display correctly
- [ ] Settings page functional
- [ ] Navigation works across all pages
- [ ] Protected routes enforcement

### ✅ Non-Functional Requirements
- [ ] Page load < 2s
- [ ] Real-time updates smooth
- [ ] Mobile responsive
- [ ] Cross-browser compatible
- [ ] No console errors
- [ ] Accessibility (keyboard navigation)
- [ ] Dark mode consistent
- [ ] Design tokens applied

### ✅ Integration Requirements
- [ ] Supabase auth working
- [ ] Database queries working
- [ ] RLS policies enforced
- [ ] Market data service functional
- [ ] Paper trading engine ready
- [ ] Real-time subscriptions (partial)

---

## Known Issues & Limitations

### Current Limitations
1. **Node Version**: Requires Node.js >=20.9.0
2. **Mock Data**: Market data menggunakan simulation (bukan real Binance API)
3. **Agent Logic**: Trading decisions belum fully automated
4. **WebSocket**: Using mock updates (not real Binance WebSocket)

### Future Enhancements
1. Integrate real Binance WebSocket API
2. Implement agent decision-making logic
3. Add order book real-time display
4. Implement LLM integration untuk trading signals
5. Add backtesting functionality
6. Real-time agent logs streaming

---

## Bug Report Template

Jika menemukan bug, report dengan format:

```
**Bug Title:** [Short description]

**Steps to Reproduce:**
1. Step 1
2. Step 2
3. Step 3

**Expected Behavior:**
What should happen

**Actual Behavior:**
What actually happens

**Screenshots:**
[Attach if applicable]

**Environment:**
- Browser: Chrome 120
- OS: macOS 14
- Screen: 1920x1080

**Console Errors:**
[Paste console errors]
```

---

**Testing Completed Date:** __________
**Tester Name:** __________
**Overall Status:** ✅ PASS / ❌ FAIL
**Notes:** __________
