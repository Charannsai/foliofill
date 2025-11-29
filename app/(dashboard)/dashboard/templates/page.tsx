'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase'
import { Crown, Check } from 'lucide-react'

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTemplates = async () => {
      const { data } = await supabase
        .from('templates')
        .select('*')
        .order('is_default', { ascending: false })

      setTemplates(data || [])
      setLoading(false)
    }

    fetchTemplates()
  }, [])

  if (loading) {
    return <div className="text-primary-900">Loading templates...</div>
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-primary-900 mb-2">Templates</h1>
        <p className="text-primary-700">Choose a template for your portfolio design</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <Card
            key={template.id}
            className={`relative overflow-hidden ${
              template.is_default ? 'ring-2 ring-primary-500' : ''
            }`}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{template.name}</CardTitle>
                {template.is_default && (
                  <div className="flex items-center gap-1 px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">
                    <Check className="w-3 h-3" />
                    Active
                  </div>
                )}
                {template.status === 'coming_soon' && (
                  <div className="flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs">
                    <Crown className="w-3 h-3" />
                    Coming Soon
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-primary-600 text-sm">Template Preview</span>
              </div>
              
              <Button
                className="w-full"
                disabled={template.status === 'coming_soon' || template.is_default}
                variant={template.is_default ? 'secondary' : 'outline'}
              >
                {template.is_default 
                  ? 'Currently Active' 
                  : template.status === 'coming_soon' 
                    ? 'Coming Soon' 
                    : 'Select Template'
                }
              </Button>
              
              {template.status === 'coming_soon' && (
                <p className="text-xs text-primary-500 mt-2 text-center">
                  Template switching will be available soon
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
        <h3 className="font-semibold text-primary-900 mb-2">More Templates Coming Soon</h3>
        <p className="text-primary-700 mb-4">
          We're working on more beautiful templates for your portfolio. Stay tuned for updates!
        </p>
        <div className="flex gap-4 text-sm text-primary-600">
          <span>• Minimal Pro Design</span>
          <span>• Creative Bold Layout</span>
          <span>• Professional Corporate</span>
        </div>
      </div>
    </div>
  )
}