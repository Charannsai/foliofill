'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { User, Settings, FileText, Palette, LogOut } from 'lucide-react'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
        return
      }
      setUser(user)
      setLoading(false)
    }
    getUser()
  }, [router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-brown-50 flex items-center justify-center">
        <div className="text-primary-900">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brown-50">
      <nav className="bg-white border-b border-primary-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="font-bold text-xl text-primary-900">
              Folio
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-primary-700">
                {user?.user_metadata?.username || user?.email}
              </span>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        <aside className="w-64 bg-white border-r border-primary-200 min-h-[calc(100vh-4rem)]">
          <nav className="p-4 space-y-2">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-primary-700 hover:bg-primary-50 hover:text-primary-900"
            >
              <User className="w-5 h-5" />
              Overview
            </Link>
            <Link
              href="/dashboard/editor"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-primary-700 hover:bg-primary-50 hover:text-primary-900"
            >
              <FileText className="w-5 h-5" />
              Editor
            </Link>
            <Link
              href="/dashboard/templates"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-primary-700 hover:bg-primary-50 hover:text-primary-900"
            >
              <Palette className="w-5 h-5" />
              Templates
            </Link>
            <Link
              href="/dashboard/settings"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-primary-700 hover:bg-primary-50 hover:text-primary-900"
            >
              <Settings className="w-5 h-5" />
              Settings
            </Link>
          </nav>
        </aside>

        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  )
}