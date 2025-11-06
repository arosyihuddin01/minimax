'use client'

import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/dashboard-layout'
import { supabase } from '@/lib/supabase-client'
import { useAuthStore } from '@/lib/auth-store'
import { History as HistoryIcon, TrendingUp, TrendingDown, Filter } from 'lucide-react'
import { TradingHistory } from '@/lib/types'
import { format } from 'date-fns'

export default function HistoryPage() {
  const { user } = useAuthStore()
  const [history, setHistory] = useState<TradingHistory[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadHistory()
    }
  }, [user])

  const loadHistory = async () => {
    try {
      const { data, error } = await supabase
        .from('trading_history')
        .select('*')
        .eq('user_id', user?.id)
        .order('closed_at', { ascending: false })
        .limit(50)

      if (error) throw error
      setHistory(data || [])
    } catch (error) {
      console.error('Error loading history:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-text-primary mb-2">Trading History</h1>
            <p className="text-text-secondary">Riwayat transaksi trading Anda</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card p-6">
            <div className="text-sm text-text-secondary mb-2">Total Trades</div>
            <div className="text-3xl font-bold text-text-primary">{history.length}</div>
          </div>
          <div className="card p-6">
            <div className="text-sm text-text-secondary mb-2">Win Rate</div>
            <div className="text-3xl font-bold text-success-500">
              {history.length > 0
                ? ((history.filter(h => h.realized_pnl > 0).length / history.length) * 100).toFixed(1)
                : 0}%
            </div>
          </div>
          <div className="card p-6">
            <div className="text-sm text-text-secondary mb-2">Total P&L</div>
            <div className={`text-3xl font-bold font-mono ${
              history.reduce((sum, h) => sum + h.realized_pnl, 0) >= 0 
                ? 'text-success-500' 
                : 'text-error-500'
            }`}>
              {history.reduce((sum, h) => sum + h.realized_pnl, 0) >= 0 ? '+' : ''}
              ${Math.abs(history.reduce((sum, h) => sum + h.realized_pnl, 0)).toFixed(2)}
            </div>
          </div>
        </div>

        {/* History Table */}
        <div className="card overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-text-secondary">Loading history...</div>
          ) : history.length === 0 ? (
            <div className="p-12 text-center">
              <HistoryIcon className="w-12 h-12 text-text-tertiary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">Belum Ada Riwayat Trading</h3>
              <p className="text-text-secondary">Riwayat transaksi trading Anda akan muncul di sini</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-bg-primary border-b border-border-moderate">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">
                      Waktu
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">
                      Pair
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">
                      Side
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-text-secondary uppercase tracking-wider">
                      Entry Price
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-text-secondary uppercase tracking-wider">
                      Exit Price
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-text-secondary uppercase tracking-wider">
                      Quantity
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-text-secondary uppercase tracking-wider">
                      P&L
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {history.map((trade) => (
                    <tr key={trade.id} className="hover:bg-bg-interactive transition">
                      <td className="px-6 py-4 text-sm text-text-primary">
                        {format(new Date(trade.closed_at), 'dd MMM yyyy HH:mm')}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-text-primary">
                        {trade.crypto_pair}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 text-sm font-medium ${
                          trade.side === 'buy' ? 'text-success-500' : 'text-error-500'
                        }`}>
                          {trade.side === 'buy' ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : (
                            <TrendingDown className="w-4 h-4" />
                          )}
                          {trade.side.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-mono text-text-primary">
                        ${trade.entry_price.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-mono text-text-primary">
                        ${trade.exit_price.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-mono text-text-primary">
                        {trade.quantity.toFixed(4)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className={`text-sm font-mono font-medium ${
                          trade.realized_pnl >= 0 ? 'text-success-500' : 'text-error-500'
                        }`}>
                          {trade.realized_pnl >= 0 ? '+' : ''}${Math.abs(trade.realized_pnl).toFixed(2)}
                        </div>
                        <div className={`text-xs font-mono ${
                          trade.realized_pnl_percentage >= 0 ? 'text-success-400' : 'text-error-400'
                        }`}>
                          {trade.realized_pnl_percentage >= 0 ? '+' : ''}{trade.realized_pnl_percentage.toFixed(2)}%
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
