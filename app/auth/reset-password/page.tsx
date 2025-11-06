'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { TrendingUp, Lock, AlertCircle, Loader2, CheckCircle, Eye, EyeOff } from 'lucide-react'
import { supabase } from '@/lib/supabase-client'

export default function ResetPasswordPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [sessionChecked, setSessionChecked] = useState(false)

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        // Redirect ke forgot password jika tidak ada session
        router.push('/auth/forgot-password')
        return
      }
      
      setSessionChecked(true)
    }

    checkSession()
  }, [router])

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Validasi password
    if (password !== confirmPassword) {
      setError('Password tidak cocok')
      return
    }

    if (password.length < 6) {
      setError('Password harus minimal 6 karakter')
      return
    }

    setLoading(true)

    try {
      const { data, error } = await supabase.auth.updateUser({
        password: password
      })

      if (error) throw error

      if (data.user) {
        setSuccess(true)
        
        // Redirect ke dashboard setelah 3 detik
        setTimeout(() => {
          router.push('/dashboard')
        }, 3000)
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat reset password')
    } finally {
      setLoading(false)
    }
  }

  // Tampilkan loading jika masih memeriksa session
  if (!sessionChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#101010]">
        <div className="flex items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
          <span className="text-gray-300">Memverifikasi session...</span>
        </div>
      </div>
    )
  }

  if (success) {
    return (
      <div className="min-h-screen flex bg-[#101010]">
        {/* Left Side - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-md">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">AI Trading</h1>
                <p className="text-sm text-gray-400">Paper Trading Platform</p>
              </div>
            </div>

            {/* Success Card */}
            <div className="bg-[#181818] border border-gray-800 rounded-2xl p-6 sm:p-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h2 className="text-2xl font-semibold text-white mb-3">Password Berhasil Diperbarui!</h2>
                <p className="text-gray-300 mb-8">
                  Password akun Anda telah berhasil diubah. Anda akan diarahkan ke dashboard dalam beberapa detik.
                </p>
                
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-left">
                    <h3 className="text-sm font-medium text-green-400 mb-2">Yang berhasil:</h3>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Password baru telah disimpan</li>
                      <li>• Semua session aktif</li>
                      <li>• Akun Anda aman</li>
                    </ul>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Mengarahkan ke dashboard...</span>
                  </div>

                  <Link href="/dashboard" className="block w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition flex items-center justify-center gap-2">
                    <span>Ke Dashboard Sekarang</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Hero */}
        <div className="hidden lg:flex lg:w-1/2 bg-[#101010] items-center justify-center p-12">
          <div className="max-w-lg text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-600/10 mb-8">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Password Updated!
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Akun trading Anda sekarang menggunakan password baru yang aman dan mudah diingat.
            </p>
            <div className="grid grid-cols-2 gap-6 text-left">
              <div className="space-y-2 text-center">
                <div className="text-3xl font-bold text-green-400">Aman</div>
                <div className="text-sm text-gray-400">Password Baru</div>
              </div>
              <div className="space-y-2 text-center">
                <div className="text-3xl font-bold text-blue-400">Aktif</div>
                <div className="text-sm text-gray-400">Session</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex bg-[#101010]">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">AI Trading</h1>
              <p className="text-sm text-gray-400">Paper Trading Platform</p>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-[#181818] border border-gray-800 rounded-2xl p-6 sm:p-8">
            <h2 className="text-3xl font-semibold text-white mb-2">Reset Password</h2>
            <p className="text-gray-300 mb-8">
              Masukkan password baru yang kuat dan mudah diingat
            </p>

            {error && (
              <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            <form onSubmit={handleResetPassword} className="space-y-6">
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                  Password Baru
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    required
                    minLength={6}
                    className="w-full h-12 pl-12 pr-12 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {password && (
                  <div className="mt-2 text-xs">
                    <div className={`flex items-center gap-2 ${password.length >= 6 ? 'text-green-400' : 'text-gray-400'}`}>
                      <div className={`w-2 h-2 rounded-full ${password.length >= 6 ? 'bg-green-500' : 'bg-gray-400'}`} />
                      <span>Minimal 6 karakter</span>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
                  Konfirmasi Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Ulangi password baru"
                    required
                    className="w-full h-12 pl-12 pr-12 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {confirmPassword && (
                  <div className="mt-2 text-xs">
                    <div className={`flex items-center gap-2 ${password === confirmPassword ? 'text-green-400' : 'text-red-400'}`}>
                      <div className={`w-2 h-2 rounded-full ${password === confirmPassword ? 'bg-green-500' : 'bg-red-500'}`} />
                      <span>{password === confirmPassword ? 'Password cocok' : 'Password tidak cocok'}</span>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading || password !== confirmPassword || password.length < 6}
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-medium rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Memperbarui...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Update Password</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-center">
              <Link 
                href="/auth/signin" 
                className="text-sm text-blue-400 hover:text-blue-300 transition"
              >
                Kembali ke Login
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Hero */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#101010] items-center justify-center p-12">
        <div className="max-w-lg text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-600/10 mb-8">
            <Lock className="w-10 h-10 text-blue-400" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            Password Baru
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Pilih password yang kuat dan mudah diingat untuk keamanan akun trading Anda
          </p>
          <div className="space-y-4 text-left">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-[#181818]/50">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-white mb-1">Minimal 6 Karakter</div>
                <div className="text-sm text-gray-400">Gunakan kombinasi huruf, angka, dan simbol</div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-lg bg-[#181818]/50">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-white mb-1">Aman & Terenkripsi</div>
                <div className="text-sm text-gray-400">Password disimpan dengan enkripsi tinggi</div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-lg bg-[#181818]/50">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-white mb-1">Instant Update</div>
                <div className="text-sm text-gray-400">Password langsung aktif setelah submit</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
