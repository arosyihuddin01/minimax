'use client'

import { useState, useEffect } from 'react'
import { X, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabase-client'
import { useAuthStore } from '@/lib/auth-store'
import { Button } from '@/components/ui'

interface CreateAgentModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function CreateAgentModal({ isOpen, onClose, onSuccess }: CreateAgentModalProps) {
  const { user } = useAuthStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [providers, setProviders] = useState<any[]>([])
  
  const [formData, setFormData] = useState({
    name: '',
    crypto_pair: 'BTC/USDT',
    llm_provider_id: '',
    risk_percentage: 2,
    stop_loss_percentage: 5,
    take_profit_percentage: 10,
    max_position_size: 1000,
    trading_frequency: 'medium'
  })

  useEffect(() => {
    if (isOpen) {
      loadProviders()
    }
  }, [isOpen])

  const loadProviders = async () => {
    try {
      const { data, error } = await supabase
        .from('llm_providers')
        .select('id, name, provider_type')
        .eq('user_id', user?.id)
        .eq('is_active', true)

      if (error) throw error
      setProviders(data || [])
      
      if (data && data.length > 0) {
        setFormData(prev => ({ ...prev, llm_provider_id: data[0].id }))
      }
    } catch (err) {
      console.error('Error loading providers:', err)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      if (!formData.llm_provider_id) {
        throw new Error('Silakan pilih LLM Provider')
      }

      const { data, error } = await supabase
        .from('trading_agents')
        .insert([{
          user_id: user?.id,
          name: formData.name,
          crypto_pair: formData.crypto_pair,
          llm_provider_id: formData.llm_provider_id,
          risk_percentage: formData.risk_percentage,
          stop_loss_percentage: formData.stop_loss_percentage,
          take_profit_percentage: formData.take_profit_percentage,
          max_position_size: formData.max_position_size,
          trading_frequency: formData.trading_frequency,
          status: 'stopped',
          total_trades: 0,
          win_rate: 0,
          total_pnl: 0,
          strategy_params: {}
        }])
        .select()

      if (error) throw error

      onSuccess()
      onClose()
      
      // Reset form
      setFormData({
        name: '',
        crypto_pair: 'BTC/USDT',
        llm_provider_id: '',
        risk_percentage: 2,
        stop_loss_percentage: 5,
        take_profit_percentage: 10,
        max_position_size: 1000,
        trading_frequency: 'medium'
      })
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan saat membuat agent')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
      <div className="bg-[#181818] border border-gray-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-2xl font-bold text-white">Buat Trading Agent Baru</h2>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#202020] transition"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}

          {providers.length === 0 && (
            <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm">
              Anda belum memiliki LLM Provider aktif. Silakan tambahkan provider terlebih dahulu di halaman Settings.
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Nama Agent *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., BTC Scalper Pro"
              required
              className="w-full h-12 px-4 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Crypto Pair *
              </label>
              <select
                value={formData.crypto_pair}
                onChange={(e) => setFormData({ ...formData, crypto_pair: e.target.value })}
                className="w-full h-12 px-4 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="BTC/USDT">BTC/USDT</option>
                <option value="ETH/USDT">ETH/USDT</option>
                <option value="BNB/USDT">BNB/USDT</option>
                <option value="SOL/USDT">SOL/USDT</option>
                <option value="XRP/USDT">XRP/USDT</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                LLM Provider *
              </label>
              <select
                value={formData.llm_provider_id}
                onChange={(e) => setFormData({ ...formData, llm_provider_id: e.target.value })}
                required
                disabled={providers.length === 0}
                className="w-full h-12 px-4 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
              >
                <option value="">Pilih Provider</option>
                {providers.map(provider => (
                  <option key={provider.id} value={provider.id}>
                    {provider.name} ({provider.provider_type})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Risk % (per trade)
              </label>
              <input
                type="number"
                value={formData.risk_percentage}
                onChange={(e) => setFormData({ ...formData, risk_percentage: parseFloat(e.target.value) })}
                min="0.1"
                max="10"
                step="0.1"
                className="w-full h-12 px-4 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Trading Frequency
              </label>
              <select
                value={formData.trading_frequency}
                onChange={(e) => setFormData({ ...formData, trading_frequency: e.target.value })}
                className="w-full h-12 px-4 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="high">High (1-5 min)</option>
                <option value="medium">Medium (5-15 min)</option>
                <option value="low">Low (15-60 min)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Stop Loss %
              </label>
              <input
                type="number"
                value={formData.stop_loss_percentage}
                onChange={(e) => setFormData({ ...formData, stop_loss_percentage: parseFloat(e.target.value) })}
                min="1"
                max="50"
                step="0.5"
                className="w-full h-12 px-4 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Take Profit %
              </label>
              <input
                type="number"
                value={formData.take_profit_percentage}
                onChange={(e) => setFormData({ ...formData, take_profit_percentage: parseFloat(e.target.value) })}
                min="1"
                max="100"
                step="0.5"
                className="w-full h-12 px-4 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Max Position Size (USDT)
            </label>
            <input
              type="number"
              value={formData.max_position_size}
              onChange={(e) => setFormData({ ...formData, max_position_size: parseFloat(e.target.value) })}
              min="10"
              max="100000"
              step="10"
              className="w-full h-12 px-4 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={loading}
              className="flex-1"
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={loading || providers.length === 0}
              className="flex-1"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Membuat...</span>
                </>
              ) : (
                <span>Buat Agent</span>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
