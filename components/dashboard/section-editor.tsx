'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Trash2 } from 'lucide-react'

interface SectionEditorProps {
  section: any
  content: any
  onContentChange: (data: any) => void
}

export function SectionEditor({ section, content, onContentChange }: SectionEditorProps) {
  const [data, setData] = useState(content?.data || {})

  const updateData = (key: string, value: any) => {
    const newData = { ...data, [key]: value }
    setData(newData)
    onContentChange(newData)
  }

  const addArrayItem = (key: string, defaultItem: any) => {
    const currentArray = data[key] || []
    updateData(key, [...currentArray, defaultItem])
  }

  const updateArrayItem = (key: string, index: number, item: any) => {
    const currentArray = data[key] || []
    const newArray = [...currentArray]
    newArray[index] = item
    updateData(key, newArray)
  }

  const removeArrayItem = (key: string, index: number) => {
    const currentArray = data[key] || []
    const newArray = currentArray.filter((_: any, i: number) => i !== index)
    updateData(key, newArray)
  }

  const renderField = (key: string, value: any, label: string) => {
    if (Array.isArray(value)) {
      return (
        <div key={key} className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-primary-700">{label}</label>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                if (key === 'technologies') {
                  addArrayItem(key, { name: '', category: 'frontend' })
                } else if (key === 'projects') {
                  addArrayItem(key, { name: '', description: '', tech: [], github: '', demo: '' })
                } else if (key === 'experiences') {
                  addArrayItem(key, { company: '', role: '', duration: '', description: '' })
                } else if (key === 'metrics') {
                  addArrayItem(key, { label: '', value: '' })
                } else if (key === 'publications') {
                  addArrayItem(key, { title: '', link: '', description: '' })
                } else {
                  addArrayItem(key, '')
                }
              }}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          {value.map((item: any, index: number) => (
            <Card key={index} className="p-4">
              <div className="flex justify-between items-start mb-3">
                <span className="text-sm font-medium text-primary-600">Item {index + 1}</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => removeArrayItem(key, index)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              {typeof item === 'string' ? (
                <Input
                  value={item}
                  onChange={(e) => updateArrayItem(key, index, e.target.value)}
                />
              ) : (
                <div className="space-y-3">
                  {Object.entries(item).map(([itemKey, itemValue]) => (
                    <div key={itemKey}>
                      <label className="block text-xs font-medium text-primary-600 mb-1">
                        {itemKey.charAt(0).toUpperCase() + itemKey.slice(1)}
                      </label>
                      {itemKey === 'description' ? (
                        <Textarea
                          value={itemValue as string}
                          onChange={(e) => updateArrayItem(key, index, { ...item, [itemKey]: e.target.value })}
                        />
                      ) : (
                        <Input
                          value={itemValue as string}
                          onChange={(e) => updateArrayItem(key, index, { ...item, [itemKey]: e.target.value })}
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </Card>
          ))}
        </div>
      )
    }

    return (
      <div key={key}>
        <label className="block text-sm font-medium text-primary-700 mb-2">
          {label}
        </label>
        {key.includes('description') || key === 'tagline' ? (
          <Textarea
            value={value || ''}
            onChange={(e) => updateData(key, e.target.value)}
          />
        ) : (
          <Input
            value={value || ''}
            onChange={(e) => updateData(key, e.target.value)}
          />
        )}
      </div>
    )
  }

  const getFieldsForSection = () => {
    switch (section.type) {
      case 'hero':
        return [
          ['name', data.name, 'Name'],
          ['role', data.role, 'Role'],
          ['tagline', data.tagline, 'Tagline'],
          ['profileImage', data.profileImage, 'Profile Image URL'],
          ['email', data.email, 'Email'],
          ['github', data.github, 'GitHub URL'],
          ['linkedin', data.linkedin, 'LinkedIn URL'],
          ['kaggle', data.kaggle, 'Kaggle URL'],
        ]
      case 'tech-stack':
        return [['technologies', data.technologies || [], 'Technologies']]
      case 'skills-tools':
        return [['tools', data.tools || [], 'Tools']]
      case 'projects':
      case 'data-projects':
        return [['projects', data.projects || [], 'Projects']]
      case 'experience':
        return [['experiences', data.experiences || [], 'Experiences']]
      case 'metrics':
        return [['metrics', data.metrics || [], 'Metrics']]
      case 'publications':
        return [['publications', data.publications || [], 'Publications']]
      case 'contact':
        return [
          ['email', data.email, 'Email'],
          ['location', data.location, 'Location'],
          ['openToRoles', data.openToRoles, 'Open to Roles'],
        ]
      default:
        return Object.entries(data).map(([key, value]) => [key, value, key])
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-primary-900 mb-4">{section.title}</h3>
        <div className="space-y-4">
          {getFieldsForSection().map(([key, value, label]) => 
            renderField(key as string, value, label as string)
          )}
        </div>
      </div>
    </div>
  )
}