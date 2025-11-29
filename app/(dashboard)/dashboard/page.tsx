'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { ExternalLink, Edit, Eye } from 'lucide-react'

export default function DashboardPage() {
  const [portfolio, setPortfolio] = useState<any>(null)
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      setUser(user)

      // Get user profile
      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single()

      // Get portfolio
      const { data: portfolioData } = await supabase
        .from('portfolios')
        .select('*, domains(*)')
        .eq('user_id', user.id)
        .single()

      setPortfolio(portfolioData)
      setLoading(false)
    }

    fetchData()
  }, [])

  const togglePublish = async () => {
    if (!portfolio) return

    const { error } = await supabase
      .from('portfolios')
      .update({ is_published: !portfolio.is_published })
      .eq('id', portfolio.id)

    if (!error) {
      setPortfolio({ ...portfolio, is_published: !portfolio.is_published })
    }
  }

  if (loading) {
    return <div className="text-primary-900">Loading...</div>
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-primary-900 mb-2">Dashboard</h1>
        <p className="text-primary-700">Manage your portfolio and track your progress</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Portfolio Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-primary-700">Status:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  portfolio?.is_published 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {portfolio?.is_published ? 'Published' : 'Draft'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-primary-700">Domain:</span>
                <span className="text-primary-900 font-medium">
                  {portfolio?.domains?.label}
                </span>
              </div>
              <Button
                onClick={togglePublish}
                variant={portfolio?.is_published ? 'outline' : 'primary'}
                className="w-full"
              >
                {portfolio?.is_published ? 'Unpublish' : 'Publish'}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Edit className="w-5 h-5" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/dashboard/editor">
              <Button variant="outline" className="w-full justify-start">
                <Edit className="w-4 h-4 mr-2" />
                Edit Portfolio
              </Button>
            </Link>
            {portfolio?.is_published && (
              <Link href={`/${user?.user_metadata?.username}`} target="_blank">
                <Button variant="outline" className="w-full justify-start">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Live Site
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Portfolio URL</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-sm text-primary-600">Your portfolio is available at:</p>
              <div className="p-2 bg-primary-50 rounded border text-sm font-mono">
                {user?.user_metadata?.username}.folio.com
              </div>
              <p className="text-xs text-primary-500">
                Custom domains coming soon
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}