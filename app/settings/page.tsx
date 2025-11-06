'use client'

import DashboardLayout from '@/components/dashboard-layout'
import { useAuthStore } from '@/lib/auth-store'
import { User, Bell, Shield, Key } from 'lucide-react'

export default function SettingsPage() {
  const { user } = useAuthStore()

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-text-primary mb-2">Settings</h1>
          <p className="text-text-secondary">Kelola preferensi dan pengaturan akun Anda</p>
        </div>

        {/* Settings Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Profile Settings */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-accent-primary/10 flex items-center justify-center">
                <User className="w-5 h-5 text-accent-primary" />
              </div>
              <h2 className="text-xl font-semibold text-text-primary">Profil</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="w-full h-12 px-4 bg-bg-elevated border border-border-subtle rounded-lg text-text-primary opacity-50 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Display Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full h-12 px-4 bg-bg-elevated border border-border-subtle rounded-lg text-text-primary focus:outline-none focus:border-accent-primary"
                />
              </div>
              <button className="btn-primary h-10 px-6 text-sm">
                Simpan Perubahan
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-warning-500/10 flex items-center justify-center">
                <Bell className="w-5 h-5 text-warning-500" />
              </div>
              <h2 className="text-xl font-semibold text-text-primary">Notifikasi</h2>
            </div>
            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <span className="text-sm text-text-primary">Email Notifications</span>
                <input type="checkbox" className="w-5 h-5 rounded border-border-subtle bg-bg-elevated text-accent-primary" />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-text-primary">Trade Alerts</span>
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border-subtle bg-bg-elevated text-accent-primary" />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-text-primary">Agent Status Changes</span>
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border-subtle bg-bg-elevated text-accent-primary" />
              </label>
            </div>
          </div>

          {/* Security */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-error-500/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-error-500" />
              </div>
              <h2 className="text-xl font-semibold text-text-primary">Keamanan</h2>
            </div>
            <div className="space-y-4">
              <button className="w-full h-12 px-4 rounded-lg bg-bg-interactive hover:bg-bg-tooltip border border-border-subtle transition text-left">
                <div className="text-sm font-medium text-text-primary">Ubah Password</div>
                <div className="text-xs text-text-tertiary">Update password akun Anda</div>
              </button>
            </div>
          </div>

          {/* API Keys */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-info-500/10 flex items-center justify-center">
                <Key className="w-5 h-5 text-info-500" />
              </div>
              <h2 className="text-xl font-semibold text-text-primary">API Keys</h2>
            </div>
            <div className="space-y-4">
              <p className="text-sm text-text-secondary">
                Generate API keys untuk integrasi eksternal
              </p>
              <button className="btn-primary h-10 px-6 text-sm">
                Generate API Key
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
