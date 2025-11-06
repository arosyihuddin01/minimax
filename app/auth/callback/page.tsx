'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase-client'
import { Loader2 } from 'lucide-react'

export default function AuthCallbackPage() {
  const router = useRouter()

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Get the code from the URL
        const { data, error } = await supabase.auth.exchangeCodeForSession(
          new URLSearchParams(window.location.search).get('code') || ''
        )

        if (error) throw error

        if (data.session) {
          // Redirect to dashboard after successful authentication
          router.push('/dashboard')
        } else {
          // If no session, redirect to signin
          router.push('/auth/signin')
        }
      } catch (error) {
        console.error('Error during auth callback:', error)
        router.push('/auth/signin')
      }
    }

    handleCallback()
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#101010]">
      <div className="text-center">
        <Loader2 className="w-12 h-12 animate-spin text-blue-500 mx-auto mb-4" />
        <p className="text-gray-300">Memproses login...</p>
      </div>
    </div>
  )
}
