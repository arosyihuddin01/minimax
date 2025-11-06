# AI Trading Platform - Paper Trading with Multi-Agent System

This is a comprehensive AI trading platform with paper trading capabilities, featuring multiple AI agents, real-time market data, and custom LLM provider integration.

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ 
- Supabase account
- Git

### Installation
1. Clone the repository
2. Install dependencies: `npm install`
3. Copy environment variables: `cp .env.template .env.local`
4. Configure your environment variables
5. Run development server: `npm run dev`

### Environment Variables
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 📚 Features

### 🔐 Authentication System
- Email/Password authentication
- Google OAuth integration
- Password reset functionality
- Secure session management

### 🤖 Multi-Agent Trading System
- Create and manage multiple AI trading agents
- Risk management parameters
- Custom crypto pair selection
- Agent status controls (Start/Pause/Stop)

### ⚙️ LLM Provider Management
- Support for multiple providers (OpenAI, Anthropic, Groq, Custom)
- Secure API key management
- Provider configuration and testing

### 📈 Real-Time Market Monitoring
- Live price charts with candlestick patterns
- Orderbook visualization
- Real-time market data via WebSocket
- Multiple crypto pairs support

### 📋 Trading History & Analytics
- Complete trading history tracking
- Position management
- P&L calculations
- Performance analytics

### 🎨 Professional UI/UX
- Dark mode interface optimized for trading
- Skeleton loading animations
- Responsive design
- Professional color scheme

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: TailwindCSS, Dark theme
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Charts**: TradingView Lightweight Charts
- **Real-time**: WebSocket connections
- **State Management**: React State + Context

## 📖 Documentation

### Deployment Guides
- `PANDUAN-DEPLOYMENT.md` - Indonesian deployment guide
- `DEPLOYMENT-TESTING-GUIDE.md` - Comprehensive testing guide
- `GOOGLE-OAUTH-SETUP.md` - Google OAuth configuration

### Implementation Details
- `LAPORAN-AKHIR.md` - Complete project report (Indonesian)
- `IMPLEMENTATION-SUMMARY.md` - Technical implementation summary
- `TESTING-GUIDE.md` - Testing procedures and checklists

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Project Structure
```
app/
├── auth/            # Authentication pages
├── agents/          # Agent management
├── dashboard/       # Main dashboard
├── market/          # Market monitoring
├── settings/        # User settings & providers
├── components/      # Reusable UI components
└── lib/            # Utilities and configurations
```

## 🌟 Key Features Implemented

✅ **Complete Authentication System**
- Sign up/Sign in with email
- Google OAuth integration
- Password reset flow
- Session management

✅ **Full CRUD Operations**
- Trading Agents management
- LLM Providers configuration
- User settings

✅ **Real-time Data**
- WebSocket market data
- Live price updates
- Agent status monitoring

✅ **Professional UI**
- Dark mode trading interface
- Responsive design
- Skeleton loading states
- Error handling

## 📊 Database Schema

The application uses optimized Supabase database with these main tables:
- `profiles` - User profile information
- `trading_agents` - AI trading agent configurations
- `trading_history` - Complete trading records
- `trading_positions` - Current positions
- `llm_providers` - LLM provider configurations
- `agent_logs` - Agent activity logs
- `market_alerts` - Price alerts and notifications

## 🚀 Deployment

### Recommended Platforms
1. **Vercel** (Recommended) - Optimized for Next.js
2. **Railway** - Full-stack deployment
3. **Render** - Alternative with good support

### Environment Setup
Make sure to set these environment variables in your deployment platform:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Developed by MiniMax Agent - Professional AI Trading Platform

---

**Ready for production deployment/workspace* 🎉

