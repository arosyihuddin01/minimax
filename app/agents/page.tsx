'use client'

import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/dashboard-layout'
import { supabase } from '@/lib/supabase-client'
import { useAuthStore } from '@/lib/auth-store'
import { Bot, Plus, Play, Pause, Square, Edit, Trash2, TrendingUp, TrendingDown } from 'lucide-react'
import { TradingAgent } from '@/lib/types'
import { Button, Card } from '@/components/ui'
import { SkeletonCard } from '@/components/ui/skeleton'
import CreateAgentModal from './create-modal'
import DeleteAgentModal from './delete-modal'

export default function AgentsPage() {
  const { user } = useAuthStore()
  const [agents, setAgents] = useState<TradingAgent[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedAgent, setSelectedAgent] = useState<TradingAgent | null>(null)

  useEffect(() => {
    if (user) {
      loadAgents()
    }
  }, [user])

  const loadAgents = async () => {
    try {
      // Validasi session terlebih dahulu
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        console.error('No active session')
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from('trading_agents')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error loading agents:', {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        })
        throw error
      }
      
      console.log('Agents loaded successfully:', data?.length || 0, 'items')
      setAgents(data || [])
    } catch (error: any) {
      console.error('Error loading agents:', {
        message: error?.message || 'Unknown error',
        details: error?.details || 'No details',
        hint: error?.hint || 'No hint',
        error: error
      })
    } finally {
      setLoading(false)
    }
  }

  const toggleAgentStatus = async (agent: TradingAgent) => {
    try {
      const newStatus = agent.status === 'active' ? 'paused' : 'active'
      
      const { error } = await supabase
        .from('trading_agents')
        .update({ status: newStatus })
        .eq('id', agent.id)

      if (error) throw error

      // Update local state
      setAgents(agents.map(a => 
        a.id === agent.id ? { ...a, status: newStatus } : a
      ))
    } catch (error: any) {
      console.error('Error toggling agent status:', error)
      alert('Gagal mengubah status agent')
    }
  }

  const handleDeleteClick = (agent: TradingAgent) => {
    setSelectedAgent(agent)
    setShowDeleteModal(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/15 text-green-400 border-green-500'
      case 'paused': return 'bg-yellow-500/15 text-yellow-500 border-yellow-500'
      case 'stopped': return 'bg-red-500/15 text-red-400 border-red-500'
      default: return 'bg-[#181818] text-gray-500 border-gray-800'
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Trading Agents</h1>
            <p className="text-gray-300">Kelola AI trading agents Anda</p>
          </div>
          <Button icon={Plus} size="md" onClick={() => setShowCreateModal(true)}>
            Buat Agent Baru
          </Button>
        </div>

        {/* Agents Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : agents.length === 0 ? (
          <Card padding="lg" className="text-center">
            <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
              <Bot className="w-8 h-8 text-[#3b82f6]" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Belum Ada Trading Agent</h3>
            <p className="text-gray-300 mb-6 max-w-md mx-auto">
              Buat trading agent pertama Anda untuk memulai trading otomatis dengan AI
            </p>
            <Button icon={Plus} size="md" onClick={() => setShowCreateModal(true)}>
              Buat Agent Pertama
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agents.map((agent) => (
              <div key={agent.id} className="bg-[#181818] border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition group">
                {/* Agent Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-1">{agent.name}</h3>
                    <div className="text-sm text-gray-500">{agent.crypto_pair}</div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(agent.status)}`}>
                    {agent.status}
                  </div>
                </div>

                {/* Agent Stats */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">Total Trades</span>
                    <span className="text-white font-medium">{agent.total_trades}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">Win Rate</span>
                    <span className="text-white font-medium">{agent.win_rate.toFixed(1)}%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">Total P&L</span>
                    <span className={`font-mono font-medium ${agent.total_pnl >= 0 ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
                      {agent.total_pnl >= 0 ? '+' : ''}${Math.abs(agent.total_pnl).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Agent Actions */}
                <div className="flex items-center gap-2 pt-4 border-t border-gray-800">
                  <button 
                    onClick={() => toggleAgentStatus(agent)}
                    className="flex-1 h-9 px-3 rounded-lg bg-[#202020] hover:bg-[#252525] border border-gray-800 transition flex items-center justify-center gap-2 text-sm font-medium text-gray-300 hover:text-white"
                  >
                    {agent.status === 'active' ? (
                      <>
                        <Pause className="w-4 h-4" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        <span>Start</span>
                      </>
                    )}
                  </button>
                  <button 
                    onClick={() => handleDeleteClick(agent)}
                    className="h-9 px-3 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <CreateAgentModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSuccess={loadAgents}
      />
      <DeleteAgentModal
        isOpen={showDeleteModal}
        agent={selectedAgent}
        onClose={() => {
          setShowDeleteModal(false)
          setSelectedAgent(null)
        }}
        onSuccess={loadAgents}
      />
    </DashboardLayout>
  )
}
