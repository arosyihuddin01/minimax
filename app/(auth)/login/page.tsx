'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase-client'
import { signInWithGoogle, getCurrentUser, onAuthStateChange } from '@/lib/oauth-utils'
import { TrendingUp, Mail, Lock, AlertCircle, Loader2 } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Check if user is already signed in
  useEffect(() => {
    const checkCurrentUser = async () => {
      const { user } = await getCurrentUser()
      if (user) {
        router.push('/dashboard')
      }
    }
    checkCurrentUser()

    // Listen to auth state changes
    const { data: { subscription } } = onAuthStateChange((user) => {
      if (user) {
        router.push('/dashboard')
      }
    })

    return () => subscription.unsubscribe()
  }, [router])

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      if (data.user) {
        router.push('/dashboard')
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat sign in')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setError(null)
    setGoogleLoading(true)

    try {
      const { user, error } = await signInWithGoogle()
      
      if (error) throw error
      
      // Redirect will be handled automatically by Supabase
      if (user) {
        router.push('/dashboard')
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat login dengan Google')
      setGoogleLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-lg bg-accent-primary flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">AI Trading</h1>
              <p className="text-sm text-text-tertiary">Paper Trading Platform</p>
            </div>
          </div>

          {/* Form Card */}
          <div className="card p-8">
            <h2 className="text-3xl font-semibold text-text-primary mb-2">Selamat Datang Kembali</h2>
            <p className="text-text-secondary mb-8">
              Masuk ke akun Anda untuk melanjutkan trading
            </p>

            {error && (
              <div className="mb-6 p-4 rounded-lg bg-error-500/10 border border-error-500/20 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-error-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-error-400">{error}</p>
              </div>
            )}

            <form onSubmit={handleSignIn} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@contoh.com"
                    required
                    className="w-full h-12 pl-12 pr-4 bg-bg-elevated border border-border-subtle rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-text-secondary mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary" />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full h-12 pl-12 pr-4 bg-bg-elevated border border-border-subtle rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-border-subtle bg-bg-elevated text-accent-primary focus:ring-2 focus:ring-accent-primary/20"
                  />
                  <span className="text-sm text-text-secondary">Ingat saya</span>
                </label>
                <Link href="/auth/forgot-password" className="text-sm text-accent-primary hover:text-accent-hover transition">
                  Lupa password?
                </Link>
              </div>

              {/* Google Sign In Button */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border-subtle" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-bg-base text-text-tertiary">Atau lanjutkan dengan</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={googleLoading || loading}
                className="w-full h-12 flex items-center justify-center gap-3 px-4 border border-border-subtle rounded-lg bg-bg-elevated text-text-primary hover:bg-bg-hover hover:border-border-hover transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {googleLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Memproses...</span>
                  </>
                ) : (
                  <>
                    {/* Google Icon SVG */}
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    <span>Terusan dengan Google</span>
                  </>
                )}
              </button>

              <button
                type="submit"
                disabled={loading || googleLoading}
                className="btn-primary w-full h-12 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Memproses...</span>
                  </>
                ) : (
                  <span>Masuk</span>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-text-secondary">
              Belum punya akun?{' '}
              <Link href="/auth/signup" className="text-accent-primary hover:text-accent-hover font-medium transition">
                Daftar sekarang
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Hero */}
      <div className="hidden lg:flex lg:w-1/2 bg-bg-base items-center justify-center p-12">
        <div className="max-w-lg text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent-primary/10 mb-8">
            <TrendingUp className="w-10 h-10 text-accent-primary" />
          </div>
          <h2 className="text-4xl font-bold text-text-primary mb-4">
            AI-Powered Paper Trading
          </h2>
          <p className="text-lg text-text-secondary mb-8">
            Uji strategi trading Anda dengan AI agents, real-time market data, dan simulasi paper trading tanpa risiko kehilangan uang
          </p>
          <div className="grid grid-cols-3 gap-6 text-left">
            <div className="space-y-2">
              <div className="text-2xl font-bold text-success-500">Unlimited</div>
              <div className="text-sm text-text-tertiary">AI Agents</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-accent-primary">Real-Time</div>
              <div className="text-sm text-text-tertiary">Market Data</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-info-500">Zero Risk</div>
              <div className="text-sm text-text-tertiary">Paper Trading</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}