'use client'

import { useState } from 'react'
import { X, Loader2, AlertCircle } from 'lucide-react'
import { supabase } from '@/lib/supabase-client'
import { Button } from '@/components/ui'
import { LLMProvider } from '@/lib/types'

interface DeleteProviderModalProps {
  isOpen: boolean
  provider: LLMProvider | null
  onClose: () => void
  onSuccess: () => void
}

export default function DeleteProviderModal({ isOpen, provider, onClose, onSuccess }: DeleteProviderModalProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDelete = async () => {
    if (!provider) return
    
    setError(null)
    setLoading(true)

    try {
      // Check if provider is used by any agents
      const { data: agents, error: checkError } = await supabase
        .from('trading_agents')
        .select('id')
        .eq('llm_provider_id', provider.id)

      if (checkError) throw checkError

      if (agents && agents.length > 0) {
        setError(`Provider ini masih digunakan oleh ${agents.length} trading agent(s). Hapus atau ubah agents tersebut terlebih dahulu.`)
        setLoading(false)
        return
      }

      const { error } = await supabase
        .from('llm_providers')
        .delete()
        .eq('id', provider.id)

      if (error) throw error

      onSuccess()
      onClose()
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan saat menghapus provider')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen || !provider) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
      <div className="bg-[#181818] border border-gray-800 rounded-2xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-500" />
            </div>
            <h2 className="text-xl font-bold text-white">Hapus LLM Provider</h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#202020] transition"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {error && (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}

          <p className="text-gray-300">
            Apakah Anda yakin ingin menghapus provider <span className="font-semibold text-white">"{provider.name}"</span>?
          </p>

          <div className="p-4 rounded-lg bg-[#101010] border border-gray-800 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Type:</span>
              <span className="text-white font-medium">{provider.provider_type}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Base URL:</span>
              <span className="text-white font-mono text-xs truncate">{provider.base_url}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Status:</span>
              <span className={`font-medium ${provider.is_active ? 'text-green-400' : 'text-red-400'}`}>
                {provider.is_active ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>

          <p className="text-sm text-yellow-400 bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
            ⚠️ Tindakan ini tidak dapat dibatalkan. Pastikan tidak ada trading agent yang menggunakan provider ini.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3 p-6 border-t border-gray-800">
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
            type="button"
            variant="danger"
            onClick={handleDelete}
            disabled={loading}
            className="flex-1"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Menghapus...</span>
              </>
            ) : (
              <span>Hapus Provider</span>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
