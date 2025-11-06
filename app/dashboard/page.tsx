'use client'

import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/dashboard-layout'
import { supabase } from '@/lib/supabase-client'
import { useAuthStore } from '@/lib/auth-store'
import { marketDataService, TickerData } from '@/lib/market-data-service'
import { paperTradingEngine } from '@/lib/paper-trading-engine'
import { TrendingUp, TrendingDown, Bot, Wallet, Activity, AlertCircle } from 'lucide-react'
import Link from 'next/link'

interface DashboardStats {
  portfolioValue: number
  pnl24h: number
  pnl24hPercent: number
  activeAgents: number
  openPositions: number
}

export default function DashboardPage() {
  const { user } = useAuthStore()
  const [stats, setStats] = useState<DashboardStats>({
    portfolioValue: 100000,
    pnl24h: 0,
    pnl24hPercent: 0,
    activeAgents: 0,
    openPositions: 0,
  })
  const [btcPrice, setBtcPrice] = useState<TickerData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadDashboardData()
      marketDataService.subscribe('BTCUSDT', setBtcPrice)
      const cleanup = paperTradingEngine.startMonitoring(user.id)
      return () => {
        marketDataService.unsubscribe('BTCUSDT', setBtcPrice)
        cleanup()
      }
    }
  }, [user])

  const loadDashboardData = async () => {
    try {
      const { data: agents } = await supabase.from('trading_agents').select('id, status, total_pnl').eq('user_id', user?.id)
      const { data: positions } = await supabase.from('trading_positions').select('unrealized_pnl').eq('user_id', user?.id)
      
      const unrealizedPnl = positions?.reduce((sum, p) => sum + p.unrealized_pnl, 0) || 0
      const realizedPnl = agents?.reduce((sum, a) => sum + a.total_pnl, 0) || 0
      const totalPnl = unrealizedPnl + realizedPnl

      setStats({
        portfolioValue: 100000 + totalPnl,
        pnl24h: totalPnl,
        pnl24hPercent: (totalPnl / 100000) * 100,
        activeAgents: agents?.filter(a => a.status === 'active').length || 0,
        openPositions: positions?.length || 0,
      })
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      const interval = setInterval(loadDashboardData, 10000)
      return () => clearInterval(interval)
    }
  }, [user])

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-text-primary mb-2">Dashboard</h1>
            <p className="text-text-secondary">Ringkasan portfolio dan aktivitas trading Anda</p>
          </div>
          {btcPrice && (
            <div className="card p-4">
              <div className="text-xs text-text-tertiary mb-1">BTC/USDT</div>
              <div className="flex items-center gap-3">
                <div className="text-lg font-mono font-bold text-text-primary">${btcPrice.price.toFixed(2)}</div>
                <div className={`text-sm font-mono ${btcPrice.changePercent24h >= 0 ? 'text-success-500' : 'text-error-500'}`}>
                  {btcPrice.changePercent24h >= 0 ? '+' : ''}{btcPrice.changePercent24h.toFixed(2)}%
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-medium text-text-secondary">Total Portfolio</div>
              <Wallet className="w-5 h-5 text-accent-primary" />
            </div>
            <div className="text-3xl font-bold text-text-primary mb-1">${stats.portfolioValue.toLocaleString('id-ID', { minimumFractionDigits: 2 })}</div>
            <div className="text-sm text-text-tertiary">Paper Trading Balance</div>
          </div>
          
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-medium text-text-secondary">Total P&L</div>
              {stats.pnl24h >= 0 ? <TrendingUp className="w-5 h-5 text-success-500" /> : <TrendingDown className="w-5 h-5 text-error-500" />}
            </div>
            <div className={`text-3xl font-bold font-mono mb-1 ${stats.pnl24h >= 0 ? 'text-success-500' : 'text-error-500'}`}>
              {stats.pnl24h >= 0 ? '+' : ''}${Math.abs(stats.pnl24h).toLocaleString('id-ID', { minimumFractionDigits: 2 })}
            </div>
            <div className={`text-sm font-mono ${stats.pnl24hPercent >= 0 ? 'text-success-400' : 'text-error-400'}`}>
              {stats.pnl24hPercent >= 0 ? '+' : ''}{stats.pnl24hPercent.toFixed(2)}%
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-medium text-text-secondary">Active Agents</div>
              <Bot className="w-5 h-5 text-info-500" />
            </div>
            <div className="text-3xl font-bold text-text-primary mb-1">{stats.activeAgents}</div>
            <div className="text-sm text-text-tertiary">Running AI Agents</div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-medium text-text-secondary">Open Positions</div>
              <Activity className="w-5 h-5 text-warning-500" />
            </div>
            <div className="text-3xl font-bold text-text-primary mb-1">{stats.openPositions}</div>
            <div className="text-sm text-text-tertiary">Active Trades</div>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/agents" className="p-4 rounded-lg bg-bg-interactive hover:bg-bg-tooltip border border-border-subtle transition text-left group">
              <Bot className="w-6 h-6 text-success-500 mb-2 group-hover:scale-110 transition" />
              <div className="text-sm font-medium text-text-primary mb-1">Create Agent</div>
              <div className="text-xs text-text-tertiary">Setup new trading agent</div>
            </Link>
            <Link href="/market" className="p-4 rounded-lg bg-bg-interactive hover:bg-bg-tooltip border border-border-subtle transition text-left group">
              <Activity className="w-6 h-6 text-accent-primary mb-2 group-hover:scale-110 transition" />
              <div className="text-sm font-medium text-text-primary mb-1">View Market</div>
              <div className="text-xs text-text-tertiary">Real-time market data</div>
            </Link>
            <Link href="/history" className="p-4 rounded-lg bg-bg-interactive hover:bg-bg-tooltip border border-border-subtle transition text-left group">
              <AlertCircle className="w-6 h-6 text-warning-500 mb-2 group-hover:scale-110 transition" />
              <div className="text-sm font-medium text-text-primary mb-1">Trading History</div>
              <div className="text-xs text-text-tertiary">View past trades</div>
            </Link>
          </div>
        </div>

        {stats.activeAgents === 0 && (
          <div className="card p-6 border-accent-primary/30">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-primary/10 flex items-center justify-center flex-shrink-0">
                <Bot className="w-6 h-6 text-accent-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-text-primary mb-2">Mulai Trading dengan AI</h3>
                <p className="text-text-secondary mb-4">Anda belum memiliki trading agent. Buat agent pertama Anda untuk memulai trading otomatis dengan AI.</p>
                <Link href="/agents" className="btn-primary h-10 px-6 text-sm inline-flex items-center gap-2">
                  <Bot className="w-4 h-4" />
                  Buat Agent Pertama
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
