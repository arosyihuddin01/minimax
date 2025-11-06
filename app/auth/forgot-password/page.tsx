'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { TrendingUp, Mail, AlertCircle, Loader2, CheckCircle, ArrowLeft } from 'lucide-react'
import { sendPasswordResetEmail } from '@/lib/oauth-utils'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(false)
    setLoading(true)

    try {
      await sendPasswordResetEmail({
        email,
        redirectTo: `${window.location.origin}/auth/reset-password`,
      })

      setSuccess(true)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat mengirim email reset')
    } finally {
      setLoading(false)
    }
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
                <h2 className="text-2xl font-semibold text-white mb-3">Email Terkirim!</h2>
                <p className="text-gray-300 mb-8">
                  Kami telah mengirim link reset password ke <strong className="text-white">{email}</strong>. Silakan cek inbox Anda dan ikuti instruksi untuk reset password.
                </p>
                
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 text-left">
                    <h3 className="text-sm font-medium text-blue-400 mb-2">Tips:</h3>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Cek folder spam/junk jika email tidak ditemukan</li>
                      <li>• Link reset berlaku selama 1 jam</li>
                      <li>• Hanya bisa digunakan sekali</li>
                    </ul>
                  </div>

                  <Link href="/auth/signin" className="block w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition flex items-center justify-center gap-2">
                    <ArrowLeft className="w-5 h-5" />
                    <span>Kembali ke Login</span>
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
              Periksa Email Anda
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Kami telah mengirim instruksi reset password ke email Anda. Ikuti link tersebut untuk membuat password baru.
            </p>
            <div className="grid grid-cols-2 gap-6 text-left">
              <div className="space-y-2 text-center">
                <div className="text-3xl font-bold text-green-400">Aman</div>
                <div className="text-sm text-gray-400">Email Terenkripsi</div>
              </div>
              <div className="space-y-2 text-center">
                <div className="text-3xl font-bold text-blue-400">1 Jam</div>
                <div className="text-sm text-gray-400">Berlaku</div>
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
            <h2 className="text-3xl font-semibold text-white mb-2">Lupa Password?</h2>
            <p className="text-gray-300 mb-8">
              Masukkan email Anda dan kami akan mengirim link untuk reset password
            </p>

            {error && (
              <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            <form onSubmit={handleResetPassword} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@contoh.com"
                    required
                    className="w-full h-12 pl-12 pr-4 bg-[#FFF8E1] border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-medium rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Mengirim Email...</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-5 h-5" />
                    <span>Kirim Email Reset</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-between">
              <Link 
                href="/auth/signin" 
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-300 transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali ke Login
              </Link>
            </div>

            <p className="mt-6 text-center text-sm text-gray-300">
              Belum punya akun?{' '}
              <Link href="/auth/signup" className="text-blue-400 hover:text-blue-300 font-medium transition">
                Daftar sekarang
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Hero */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#101010] items-center justify-center p-12">
        <div className="max-w-lg text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-600/10 mb-8">
            <Mail className="w-10 h-10 text-blue-400" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            Reset Password
          </h2>
          <p className="text-lg text-gray-300 mb-12">
            Tenang, kami akan membantu Anda mendapatkan kembali akses ke akun trading Anda
          </p>
          <div className="grid grid-cols-1 gap-8 text-left">
            <div className="space-y-2 text-center">
              <div className="text-3xl font-bold text-blue-400">Email</div>
              <div className="text-sm text-gray-400">Link Reset</div>
            </div>
            <div className="space-y-2 text-center">
              <div className="text-3xl font-bold text-green-400">Aman</div>
              <div className="text-sm text-gray-400">Terenkripsi</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
