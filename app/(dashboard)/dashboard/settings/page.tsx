'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { supabase } from '@/lib/supabase'
import { DOMAIN_CONFIGS } from '@/lib/domains'
import { ExternalLink, Crown } from 'lucide-react'

export default function SettingsPage() {
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      setUser(user)

      const { data: profileData } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single()

      setProfile(profileData)
      setLoading(false)
    }

    fetchData()
  }, [])

  const updateProfile = async (updates: any) => {
    if (!profile) return

    setSaving(true)
    const { error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', profile.id)

    if (!error) {
      setProfile({ ...profile, ...updates })
    }
    setSaving(false)
  }

  if (loading) {
    return <div className="text-primary-900">Loading settings...</div>
  }

  const domainConfig = DOMAIN_CONFIGS[profile?.primary_domain]

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold text-primary-900 mb-2">Settings</h1>
        <p className="text-primary-700">Manage your account and portfolio settings</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-primary-700 mb-2">
              Full Name
            </label>
            <Input
              value={profile?.full_name || ''}
              onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
              onBlur={(e) => updateProfile({ full_name: e.target.value })}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-primary-700 mb-2">
              Username
            </label>
            <Input
              value={profile?.username || ''}
              onChange={(e) => setProfile({ ...profile, username: e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '') })}
              onBlur={(e) => updateProfile({ username: e.target.value })}
            />
            <p className="text-xs text-primary-500 mt-1">
              Your portfolio URL: {profile?.username}.folio.com
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-primary-700 mb-2">
              Email
            </label>
            <Input
              value={user?.email || ''}
              disabled
              className="bg-primary-50"
            />
            <p className="text-xs text-primary-500 mt-1">
              Email cannot be changed here. Contact support if needed.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Portfolio Domain</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-primary-50 rounded-lg">
            <div>
              <h4 className="font-medium text-primary-900">{domainConfig?.label}</h4>
              <p className="text-sm text-primary-600">{domainConfig?.description}</p>
            </div>
            <Button variant="outline" size="sm" disabled>
              Change Domain
            </Button>
          </div>
          <p className="text-xs text-primary-500 mt-2">
            Domain switching will be available in a future update
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="w-5 h-5" />
            Custom Domain
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-primary-700 mb-2">
                Custom Domain
              </label>
              <Input
                placeholder="yourdomain.com"
                disabled
                className="bg-primary-50"
              />
            </div>
            <Button disabled variant="outline">
              Connect Custom Domain
            </Button>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-medium text-yellow-800 mb-2">Coming Soon</h4>
              <p className="text-sm text-yellow-700">
                Custom domain support will be available soon. You'll be able to connect your own domain 
                like yourdomain.com to your portfolio.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Portfolio URL</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-primary-50 rounded-lg">
            <div>
              <p className="font-medium text-primary-900">{profile?.username}.folio.com</p>
              <p className="text-sm text-primary-600">Your public portfolio URL</p>
            </div>
            <Button variant="outline" size="sm" asChild>
              <a href={`/${profile?.username}`} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Visit
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      {saving && (
        <div className="text-sm text-primary-600">Saving changes...</div>
      )}
    </div>
  )
}