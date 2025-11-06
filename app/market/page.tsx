'use client'

import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/dashboard-layout'
import { marketDataService, TickerData, PriceData } from '@/lib/market-data-service'
import { TrendingUp, TrendingDown, Activity } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

type TimeframeType = '1m' | '5m' | '15m' | '1h' | '4h' | '1D'

export default function MarketPage() {
  const [selectedPair, setSelectedPair] = useState('BTCUSDT')
  const [tickerData, setTickerData] = useState<TickerData | null>(null)
  const [chartData, setChartData] = useState<PriceData[]>([])
  const [timeframe, setTimeframe] = useState<TimeframeType>('1h')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const handleUpdate = (data: TickerData) => {
      setTickerData(data)
      setLoading(false)
    }

    marketDataService.subscribe(selectedPair, handleUpdate)
    loadChartData(selectedPair, timeframe)

    return () => {
      marketDataService.unsubscribe(selectedPair, handleUpdate)
    }
  }, [selectedPair, timeframe])

  const loadChartData = async (pair: string, tf: TimeframeType) => {
    setLoading(true)
    const data = await marketDataService.getCandleData(pair, tf, 50)
    setChartData(data)
    setLoading(false)
  }

  const formatPrice = (price: number) => price.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp)
    return timeframe === '1D' 
      ? date.toLocaleDateString('id-ID', { month: 'short', day: 'numeric' })
      : date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-text-primary mb-2">Market Monitoring</h1>
          <p className="text-text-secondary">Real-time crypto market data dan charts</p>
        </div>

        <div className="card p-4">
          <div className="flex items-center gap-3">
            <select 
              value={selectedPair}
              onChange={(e) => setSelectedPair(e.target.value)}
              className="h-10 px-4 bg-bg-elevated border border-border-subtle rounded-lg text-text-primary focus:outline-none focus:border-accent-primary"
            >
              <option value="BTCUSDT">BTC/USDT</option>
              <option value="ETHUSDT">ETH/USDT</option>
              <option value="BNBUSDT">BNB/USDT</option>
              <option value="ADAUSDT">ADA/USDT</option>
            </select>
            <div className="flex items-center gap-2 ml-auto">
              <div className="w-2 h-2 rounded-full bg-success-500 pulse"></div>
              <span className="text-sm text-text-tertiary">Live</span>
            </div>
          </div>
        </div>

        {tickerData && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="card p-6">
              <div className="text-sm text-text-secondary mb-2">Current Price</div>
              <div className="text-2xl font-bold font-mono text-text-primary">${formatPrice(tickerData.price)}</div>
            </div>
            <div className="card p-6">
              <div className="text-sm text-text-secondary mb-2">24h Change</div>
              <div className={`text-2xl font-bold font-mono flex items-center gap-2 ${tickerData.changePercent24h >= 0 ? 'text-success-500' : 'text-error-500'}`}>
                {tickerData.changePercent24h >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                {tickerData.changePercent24h >= 0 ? '+' : ''}{tickerData.changePercent24h.toFixed(2)}%
              </div>
            </div>
            <div className="card p-6">
              <div className="text-sm text-text-secondary mb-2">24h High</div>
              <div className="text-2xl font-bold font-mono text-text-primary">${formatPrice(tickerData.high24h)}</div>
            </div>
            <div className="card p-6">
              <div className="text-sm text-text-secondary mb-2">24h Low</div>
              <div className="text-2xl font-bold font-mono text-text-primary">${formatPrice(tickerData.low24h)}</div>
            </div>
          </div>
        )}

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Price Chart</h2>
            <div className="flex items-center gap-2">
              {(['1m', '5m', '15m', '1h', '4h', '1D'] as TimeframeType[]).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`h-8 px-3 rounded-lg text-sm font-medium transition ${timeframe === tf ? 'bg-accent-primary text-white' : 'border border-border-subtle hover:border-accent-primary text-text-secondary hover:text-text-primary'}`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>
          
          {loading ? (
            <div className="h-96 rounded-lg bg-bg-base flex items-center justify-center">
              <Activity className="w-8 h-8 text-accent-primary animate-spin" />
            </div>
          ) : (
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="timestamp" tickFormatter={formatTime} stroke="#a1a1aa" style={{ fontSize: '12px' }} />
                  <YAxis domain={['auto', 'auto']} tickFormatter={(value) => `$${value.toFixed(0)}`} stroke="#a1a1aa" style={{ fontSize: '12px' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#e4e4e7' }}
                    labelFormatter={(label) => formatTime(label as number)}
                    formatter={(value: any) => [`$${value.toFixed(2)}`, 'Price']}
                  />
                  <Line type="monotone" dataKey="close" stroke="#3b82f6" strokeWidth={2} dot={false} activeDot={{ r: 6, fill: '#3b82f6' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
