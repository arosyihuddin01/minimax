'use client'

import { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  LayoutDashboard, 
  Bot, 
  TrendingUp, 
  History, 
  Settings,
  LogOut,
  Cpu,
  User
} from 'lucide-react'
import { supabase } from '@/lib/supabase-client'
import { useAuthStore } from '@/lib/auth-store'
import ProtectedRoute from '@/components/protected-route'

interface DashboardLayoutProps {
  children: ReactNode
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Trading Agents', href: '/agents', icon: Bot },
  { name: 'Market', href: '/market', icon: TrendingUp },
  { name: 'History', href: '/history', icon: History },
  { name: 'LLM Providers', href: '/settings/llm-providers', icon: Cpu },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { user } = useAuthStore()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/auth/signin')
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-bg-primary">
        {/* Top Navigation */}
        <nav className="sticky top-0 z-50 h-16 bg-bg-primary/90 backdrop-blur-lg border-b border-border-subtle">
          <div className="h-full px-6 flex items-center justify-between">
            {/* Logo */}
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent-primary flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-lg font-bold text-text-primary">AI Trading</div>
              </div>
            </Link>

            {/* User Menu */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm font-medium text-text-primary">{user?.email}</div>
                <div className="text-xs text-text-tertiary">Trader</div>
              </div>
              <button
                onClick={handleSignOut}
                className="p-2 rounded-lg bg-bg-elevated hover:bg-bg-interactive border border-border-subtle transition"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5 text-text-secondary" />
              </button>
            </div>
          </div>
        </nav>

        <div className="flex">
          {/* Sidebar */}
          <aside className="w-64 min-h-[calc(100vh-4rem)] bg-bg-base border-r border-border-subtle p-6">
            <nav className="space-y-2">
              {navigation.map((item) => {
                const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                      isActive
                        ? 'bg-accent-primary text-white'
                        : 'text-text-secondary hover:bg-bg-elevated hover:text-text-primary'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                )
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-8">
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
}
