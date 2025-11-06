'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { supabase } from '@/lib/supabase-client'
import { TrendingUp, Loader2, CheckCircle, AlertCircle } from 'lucide-react'

export default function AuthCallback() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        // Get the session from URL hash or code
        const { data, error } = await supabase.auth.getSession()
        
        if (error) {
          console.error('Auth callback error:', error)
          setStatus('error')
          setMessage('Terjadi kesalahan saat autentikasi')
          setTimeout(() => router.push('/auth/signin'), 3000)
          return
        }

        if (data.session) {
          setStatus('success')
          setMessage('Login berhasil! Mengalihkan ke dashboard...')
          
          // Redirect to dashboard after successful auth
          setTimeout(() => {
            router.push('/dashboard')
          }, 2000)
        } else {
          setStatus('error')
          setMessage('Tidak ada sesi yang ditemukan')
          setTimeout(() => router.push('/auth/signin'), 3000)
        }
      } catch (error) {
        console.error('Unexpected error:', error)
        setStatus('error')
        setMessage('Terjadi kesalahan tak terduga')
        setTimeout(() => router.push('/auth/signin'), 3000)
      }
    }

    handleAuthCallback()
  }, [router, searchParams])

  const getIcon = () => {
    switch (status) {
      case 'loading':
        return <Loader2 className="w-12 h-12 animate-spin text-accent-primary" />
      case 'success':
        return <CheckCircle className="w-12 h-12 text-success-500" />
      case 'error':
        return <AlertCircle className="w-12 h-12 text-error-500" />
    }
  }

  const getTitle = () => {
    switch (status) {
      case 'loading':
        return 'Memproses autentikasi...'
      case 'success':
        return 'Login Berhasil!'
      case 'error':
        return 'Terjadi Kesalahan'
    }
  }

  const getDescription = () => {
    switch (status) {
      case 'loading':
        return 'Kami sedang memverifikasi identitas Anda'
      case 'success':
        return message
      case 'error':
        return `${message}. Anda akan dialihkan kembali ke halaman login.`
    }
  }

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="card p-8 text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-lg bg-accent-primary flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">AI Trading</h1>
              <p className="text-sm text-text-tertiary">Paper Trading Platform</p>
            </div>
          </div>

          {/* Status */}
          <div className="space-y-4">
            <div className="flex justify-center">
              {getIcon()}
            </div>
            
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-text-primary">
                {getTitle()}
              </h2>
              <p className="text-text-secondary">
                {getDescription()}
              </p>
            </div>

            {status === 'loading' && (
              <div className="mt-6">
                <div className="h-1 bg-bg-elevated rounded-full overflow-hidden">
                  <div className="h-full bg-accent-primary animate-pulse"></div>
                </div>
              </div>
            )}

            {status === 'error' && (
              <button
                onClick={() => router.push('/auth/signin')}
                className="btn-primary mt-4 px-6 py-2"
              >
                Kembali ke Login
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}