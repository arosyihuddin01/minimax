'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase-client'
import { TrendingUp, Mail, Lock, User, AlertCircle, Loader2, CheckCircle } from 'lucide-react'

export default function SignUpPage() {
  const router = useRouter()
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [termsAccepted, setTermsAccepted] = useState(false)

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (password !== confirmPassword) {
      setError('Password tidak cocok')
      return
    }

    if (!termsAccepted) {
      setError('Anda harus menyetujui syarat dan ketentuan')
      return
    }

    if (password.length < 6) {
      setError('Password harus minimal 6 karakter')
      return
    }

    setLoading(true)

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            display_name: displayName || email.split('@')[0],
          },
        },
      })

      if (error) throw error

      if (data.user) {
        router.push('/dashboard')
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat pendaftaran')
    } finally {
      setLoading(false)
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
            <h2 className="text-3xl font-semibold text-text-primary mb-2">Buat Akun Baru</h2>
            <p className="text-text-secondary mb-8">
              Mulai trading dengan AI agents hari ini
            </p>

            {error && (
              <div className="mb-6 p-4 rounded-lg bg-error-500/10 border border-error-500/20 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-error-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-error-400">{error}</p>
              </div>
            )}

            <form onSubmit={handleSignUp} className="space-y-5">
              <div>
                <label htmlFor="displayName" className="block text-sm font-medium text-text-secondary mb-2">
                  Nama Tampilan
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary" />
                  <input
                    id="displayName"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full h-12 pl-12 pr-4 bg-bg-elevated border border-border-subtle rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition"
                  />
                </div>
              </div>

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
                    placeholder="Minimal 6 karakter"
                    required
                    className="w-full h-12 pl-12 pr-4 bg-bg-elevated border border-border-subtle rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-text-secondary mb-2">
                  Konfirmasi Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary" />
                  <input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Ulangi password"
                    required
                    className="w-full h-12 pl-12 pr-4 bg-bg-elevated border border-border-subtle rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition"
                  />
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input
                  id="terms"
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded border-border-subtle bg-bg-elevated text-accent-primary focus:ring-2 focus:ring-accent-primary/20"
                />
                <label htmlFor="terms" className="text-sm text-text-secondary">
                  Saya setuju dengan{' '}
                  <Link href="/terms" className="text-accent-primary hover:text-accent-hover">
                    Syarat & Ketentuan
                  </Link>{' '}
                  dan{' '}
                  <Link href="/privacy" className="text-accent-primary hover:text-accent-hover">
                    Kebijakan Privasi
                  </Link>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full h-12 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Mendaftar...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Buat Akun</span>
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-text-secondary">
              Sudah punya akun?{' '}
              <Link href="/auth/signin" className="text-accent-primary hover:text-accent-hover font-medium transition">
                Masuk di sini
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Hero */}
      <div className="hidden lg:flex lg:w-1/2 bg-bg-base items-center justify-center p-12">
        <div className="max-w-lg text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-success-500/10 mb-8">
            <CheckCircle className="w-10 h-10 text-success-500" />
          </div>
          <h2 className="text-4xl font-bold text-text-primary mb-4">
            Mulai Trading Sekarang
          </h2>
          <p className="text-lg text-text-secondary mb-8">
            Bergabung dengan trader lain yang menggunakan AI untuk mengoptimalkan strategi trading mereka
          </p>
          <div className="space-y-4 text-left">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-bg-elevated/50">
              <CheckCircle className="w-5 h-5 text-success-500 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-text-primary mb-1">Multi-Agent Management</div>
                <div className="text-sm text-text-tertiary">Kelola banyak AI agents dengan custom strategies</div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-lg bg-bg-elevated/50">
              <CheckCircle className="w-5 h-5 text-success-500 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-text-primary mb-1">Real-Time Market Monitoring</div>
                <div className="text-sm text-text-tertiary">Pantau pasar crypto dengan data real-time</div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-lg bg-bg-elevated/50">
              <CheckCircle className="w-5 h-5 text-success-500 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-text-primary mb-1">Risk-Free Testing</div>
                <div className="text-sm text-text-tertiary">Paper trading tanpa risiko kehilangan uang</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
