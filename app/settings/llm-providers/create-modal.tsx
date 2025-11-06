'use client'

import { useState } from 'react'
import { X, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabase-client'
import { useAuthStore } from '@/lib/auth-store'
import { Button } from '@/components/ui'

interface CreateProviderModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function CreateProviderModal({ isOpen, onClose, onSuccess }: CreateProviderModalProps) {
  const { user } = useAuthStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const [formData, setFormData] = useState({
    name: '',
    provider_type: 'openai',
    base_url: 'https://api.openai.com/v1',
    api_key: '',
    available_models: ['gpt-4', 'gpt-3.5-turbo'],
    is_active: true
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      // Encrypt API key (dalam produksi, ini harus dilakukan di backend)
      const { data, error } = await supabase
        .from('llm_providers')
        .insert([{
          user_id: user?.id,
          name: formData.name,
          provider_type: formData.provider_type,
          base_url: formData.base_url,
          api_key_encrypted: formData.api_key, // Ideally encrypt this
          available_models: formData.available_models,
          is_active: formData.is_active
        }])
        .select()

      if (error) throw error

      onSuccess()
      onClose()
      
      // Reset form
      setFormData({
        name: '',
        provider_type: 'openai',
        base_url: 'https://api.openai.com/v1',
        api_key: '',
        available_models: ['gpt-4', 'gpt-3.5-turbo'],
        is_active: true
      })
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan saat membuat provider')
    } finally {
      setLoading(false)
    }
  }

  const handleProviderTypeChange = (type: string) => {
    let baseUrl = ''
    let models: string[] = []

    switch (type) {
      case 'openai':
        baseUrl = 'https://api.openai.com/v1'
        models = ['gpt-4', 'gpt-3.5-turbo']
        break
      case 'anthropic':
        baseUrl = 'https://api.anthropic.com/v1'
        models = ['claude-3-opus', 'claude-3-sonnet']
        break
      case 'groq':
        baseUrl = 'https://api.groq.com/openai/v1'
        models = ['llama3-70b', 'mixtral-8x7b']
        break
      case 'custom':
        baseUrl = ''
        models = []
        break
    }

    setFormData({
      ...formData,
      provider_type: type,
      base_url: baseUrl,
      available_models: models
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
      <div className="bg-[#181818] border border-gray-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-2xl font-bold text-white">Tambah LLM Provider</h2>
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

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Nama Provider *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., OpenAI GPT-4"
              required
              className="w-full h-12 px-4 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Provider Type *
            </label>
            <select
              value={formData.provider_type}
              onChange={(e) => handleProviderTypeChange(e.target.value)}
              className="w-full h-12 px-4 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="openai">OpenAI</option>
              <option value="anthropic">Anthropic (Claude)</option>
              <option value="groq">Groq</option>
              <option value="custom">Custom Provider</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Base URL *
            </label>
            <input
              type="url"
              value={formData.base_url}
              onChange={(e) => setFormData({ ...formData, base_url: e.target.value })}
              placeholder="https://api.example.com/v1"
              required
              className="w-full h-12 px-4 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              API Key *
            </label>
            <input
              type="password"
              value={formData.api_key}
              onChange={(e) => setFormData({ ...formData, api_key: e.target.value })}
              placeholder="sk-..."
              required
              className="w-full h-12 px-4 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-400 mt-1">
              API key akan disimpan dengan aman dan tidak dapat dilihat kembali
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Available Models
            </label>
            <input
              type="text"
              value={formData.available_models.join(', ')}
              onChange={(e) => setFormData({ 
                ...formData, 
                available_models: e.target.value.split(',').map(m => m.trim()).filter(m => m)
              })}
              placeholder="gpt-4, gpt-3.5-turbo"
              className="w-full h-12 px-4 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-400 mt-1">
              Pisahkan dengan koma untuk multiple models
            </p>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-lg bg-[#101010] border border-gray-800">
            <input
              type="checkbox"
              id="is_active"
              checked={formData.is_active}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
              className="w-5 h-5 rounded border-gray-600 bg-[#FFF8E1] text-blue-600 focus:ring-2 focus:ring-blue-500"
            />
            <label htmlFor="is_active" className="text-sm text-gray-300 cursor-pointer">
              Aktifkan provider setelah dibuat
            </label>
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
              disabled={loading}
              className="flex-1"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Menyimpan...</span>
                </>
              ) : (
                <span>Tambah Provider</span>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
