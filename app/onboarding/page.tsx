'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DOMAIN_CONFIGS } from '@/lib/domains'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function OnboardingPage() {
  const [selectedDomain, setSelectedDomain] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()
  }, [])

  const handleDomainSelection = async () => {
    if (!selectedDomain || !user) return
    
    setLoading(true)
    try {
      // Update user's primary domain
      const { error: userError } = await supabase
        .from('users')
        .update({ primary_domain: selectedDomain })
        .eq('id', user.id)

      if (userError) throw userError

      // Get domain ID
      const { data: domain } = await supabase
        .from('domains')
        .select('id')
        .eq('key', selectedDomain)
        .single()

      if (!domain) throw new Error('Domain not found')

      // Create portfolio
      const { data: portfolio, error: portfolioError } = await supabase
        .from('portfolios')
        .insert({
          user_id: user.id,
          domain_id: domain.id,
          slug: user.user_metadata.username
        })
        .select()
        .single()

      if (portfolioError) throw portfolioError

      // Create default sections
      const domainConfig = DOMAIN_CONFIGS[selectedDomain]
      const sectionsToInsert = domainConfig.defaultSections.map(section => ({
        portfolio_id: portfolio.id,
        type: section.type,
        title: section.title,
        position: section.position
      }))

      const { data: sections, error: sectionsError } = await supabase
        .from('sections')
        .insert(sectionsToInsert)
        .select()

      if (sectionsError) throw sectionsError

      // Create default content for each section
      const contentToInsert = sections.map((section, index) => ({
        section_id: section.id,
        data: domainConfig.defaultSections[index].defaultData
      }))

      const { error: contentError } = await supabase
        .from('section_content')
        .insert(contentToInsert)

      if (contentError) throw contentError

      router.push('/dashboard')
    } catch (error) {
      console.error('Error setting up portfolio:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brown-50 to-primary-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-900 mb-4">Choose your domain</h1>
          <p className="text-primary-700">Select the domain that best describes your professional focus</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {Object.values(DOMAIN_CONFIGS).map((domain) => (
            <Card
              key={domain.key}
              className={`cursor-pointer transition-all hover:shadow-lg ${
                selectedDomain === domain.key
                  ? 'ring-2 ring-primary-500 bg-primary-50'
                  : 'bg-white hover:bg-primary-25'
              }`}
              onClick={() => setSelectedDomain(domain.key)}
            >
              <CardHeader>
                <CardTitle className="text-xl">{domain.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-primary-600 mb-4">{domain.description}</p>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-primary-700">Default sections:</p>
                  <div className="flex flex-wrap gap-2">
                    {domain.defaultSections.map((section) => (
                      <span
                        key={section.type}
                        className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                      >
                        {section.title}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={handleDomainSelection}
            disabled={!selectedDomain || loading}
            size="lg"
          >
            {loading ? 'Setting up your portfolio...' : 'Continue'}
          </Button>
        </div>
      </div>
    </div>
  )
}