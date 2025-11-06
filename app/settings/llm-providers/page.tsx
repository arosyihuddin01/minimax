'use client'

import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/dashboard-layout'
import { supabase } from '@/lib/supabase-client'
import { useAuthStore } from '@/lib/auth-store'
import { Plus, Edit, Trash2, Cpu, Check, X } from 'lucide-react'
import { LLMProvider } from '@/lib/types'
import { Button, Card } from '@/components/ui'
import { SkeletonTable } from '@/components/ui/skeleton'
import CreateProviderModal from './create-modal'
import DeleteProviderModal from './delete-modal'

export default function LLMProvidersPage() {
  const { user } = useAuthStore()
  const [providers, setProviders] = useState<LLMProvider[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedProvider, setSelectedProvider] = useState<LLMProvider | null>(null)

  useEffect(() => {
    if (user) {
      loadProviders()
    }
  }, [user])

  const loadProviders = async () => {
    try {
      // Validasi session terlebih dahulu
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        console.error('No active session')
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from('llm_providers')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error loading providers:', {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        })
        throw error
      }
      
      console.log('Providers loaded successfully:', data?.length || 0, 'items')
      setProviders(data || [])
    } catch (error: any) {
      console.error('Error loading providers:', {
        message: error?.message || 'Unknown error',
        details: error?.details || 'No details',
        hint: error?.hint || 'No hint',
        error: error
      })
    } finally {
      setLoading(false)
    }
  }

  const toggleProviderStatus = async (provider: LLMProvider) => {
    try {
      const { error } = await supabase
        .from('llm_providers')
        .update({ is_active: !provider.is_active })
        .eq('id', provider.id)

      if (error) throw error

      // Update local state
      setProviders(providers.map(p => 
        p.id === provider.id ? { ...p, is_active: !p.is_active } : p
      ))
    } catch (error: any) {
      console.error('Error toggling provider status:', error)
      alert('Gagal mengubah status provider')
    }
  }

  const handleDeleteClick = (provider: LLMProvider) => {
    setSelectedProvider(provider)
    setShowDeleteModal(true)
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">LLM Providers</h1>
            <p className="text-gray-300">Kelola provider LLM untuk trading agents</p>
          </div>
          <Button icon={Plus} size="md" onClick={() => setShowCreateModal(true)}>
            Tambah Provider
          </Button>
        </div>

        {/* Providers List */}
        {loading ? (
          <SkeletonTable />
        ) : providers.length === 0 ? (
          <Card padding="lg" className="text-center">
            <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
              <Cpu className="w-8 h-8 text-[#3b82f6]" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Belum Ada LLM Provider</h3>
            <p className="text-gray-300 mb-6 max-w-md mx-auto">
              Tambahkan LLM provider untuk mengaktifkan trading agents dengan AI
            </p>
            <Button icon={Plus} size="md" onClick={() => setShowCreateModal(true)}>
              Tambah Provider Pertama
            </Button>
          </Card>
        ) : (
          <div className="bg-[#181818] border border-gray-800 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#101010] border-b border-gray-800">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Provider
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Base URL
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {providers.map((provider) => (
                    <tr key={provider.id} className="hover:bg-[#202020] transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                            <Cpu className="w-5 h-5 text-[#3b82f6]" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-white">{provider.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-300 font-mono">
                        {provider.base_url}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-300">
                        {provider.provider_type}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => toggleProviderStatus(provider)}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border transition cursor-pointer"
                          style={{
                            backgroundColor: provider.is_active ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                            borderColor: provider.is_active ? 'rgb(16, 185, 129)' : 'rgb(239, 68, 68)',
                            color: provider.is_active ? 'rgb(52, 211, 153)' : 'rgb(248, 113, 113)'
                          }}
                        >
                          {provider.is_active ? (
                            <>
                              <Check className="w-3 h-3" />
                              Active
                            </>
                          ) : (
                            <>
                              <X className="w-3 h-3" />
                              Inactive
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => handleDeleteClick(provider)}
                            className="h-9 px-3 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition flex items-center gap-2"
                          >
                            <Trash2 className="w-4 h-4 text-red-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <CreateProviderModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSuccess={loadProviders}
      />
      <DeleteProviderModal
        isOpen={showDeleteModal}
        provider={selectedProvider}
        onClose={() => {
          setShowDeleteModal(false)
          setSelectedProvider(null)
        }}
        onSuccess={loadProviders}
      />
    </DashboardLayout>
  )
}
