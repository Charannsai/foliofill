'use client'

import { useEffect, useState } from 'react'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SectionEditor } from '@/components/dashboard/section-editor'
import { supabase } from '@/lib/supabase'
import { GripVertical, Eye, EyeOff, Save } from 'lucide-react'

interface SortableSectionProps {
  section: any
  isSelected: boolean
  onSelect: () => void
  onToggleVisibility: () => void
}

function SortableSection({ section, isSelected, onSelect, onToggleVisibility }: SortableSectionProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: section.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div ref={setNodeRef} style={style}>
      <Card
        className={`cursor-pointer transition-all ${
          isSelected ? 'ring-2 ring-primary-500 bg-primary-50' : 'hover:bg-primary-25'
        }`}
        onClick={onSelect}
      >
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium">{section.title}</CardTitle>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation()
                  onToggleVisibility()
                }}
              >
                {section.is_visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </Button>
              <div {...attributes} {...listeners} className="cursor-grab">
                <GripVertical className="w-4 h-4 text-primary-400" />
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>
    </div>
  )
}

export default function EditorPage() {
  const [sections, setSections] = useState<any[]>([])
  const [selectedSection, setSelectedSection] = useState<any>(null)
  const [sectionContent, setSectionContent] = useState<any>({})
  const [portfolio, setPortfolio] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    // Get portfolio
    const { data: portfolioData } = await supabase
      .from('portfolios')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (!portfolioData) return

    setPortfolio(portfolioData)

    // Get sections
    const { data: sectionsData } = await supabase
      .from('sections')
      .select('*')
      .eq('portfolio_id', portfolioData.id)
      .order('position')

    setSections(sectionsData || [])

    // Get section content
    const { data: contentData } = await supabase
      .from('section_content')
      .select('*')
      .in('section_id', (sectionsData || []).map(s => s.id))

    const contentMap = (contentData || []).reduce((acc, content) => {
      acc[content.section_id] = content
      return acc
    }, {})

    setSectionContent(contentMap)
    setLoading(false)

    if (sectionsData && sectionsData.length > 0) {
      setSelectedSection(sectionsData[0])
    }
  }

  const handleDragEnd = async (event: any) => {
    const { active, over } = event

    if (active.id !== over.id) {
      const oldIndex = sections.findIndex(section => section.id === active.id)
      const newIndex = sections.findIndex(section => section.id === over.id)
      
      const newSections = arrayMove(sections, oldIndex, newIndex)
      setSections(newSections)

      // Update positions in database
      const updates = newSections.map((section, index) => ({
        id: section.id,
        position: index
      }))

      for (const update of updates) {
        await supabase
          .from('sections')
          .update({ position: update.position })
          .eq('id', update.id)
      }
    }
  }

  const toggleSectionVisibility = async (sectionId: string) => {
    const section = sections.find(s => s.id === sectionId)
    if (!section) return

    const { error } = await supabase
      .from('sections')
      .update({ is_visible: !section.is_visible })
      .eq('id', sectionId)

    if (!error) {
      setSections(sections.map(s => 
        s.id === sectionId ? { ...s, is_visible: !s.is_visible } : s
      ))
    }
  }

  const handleContentChange = async (newData: any) => {
    if (!selectedSection) return

    setSaving(true)
    
    const existingContent = sectionContent[selectedSection.id]
    
    if (existingContent) {
      const { error } = await supabase
        .from('section_content')
        .update({ data: newData, updated_at: new Date().toISOString() })
        .eq('id', existingContent.id)

      if (!error) {
        setSectionContent({
          ...sectionContent,
          [selectedSection.id]: { ...existingContent, data: newData }
        })
      }
    } else {
      const { data, error } = await supabase
        .from('section_content')
        .insert({
          section_id: selectedSection.id,
          data: newData
        })
        .select()
        .single()

      if (!error && data) {
        setSectionContent({
          ...sectionContent,
          [selectedSection.id]: data
        })
      }
    }
    
    setSaving(false)
  }

  if (loading) {
    return <div className="text-primary-900">Loading editor...</div>
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6">
      {/* Sections List */}
      <div className="w-80 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-primary-900">Sections</h2>
          <div className="flex items-center gap-2">
            {saving && <span className="text-sm text-primary-600">Saving...</span>}
            <Save className={`w-4 h-4 ${saving ? 'text-primary-600' : 'text-green-600'}`} />
          </div>
        </div>
        
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-2">
              {sections.map((section) => (
                <SortableSection
                  key={section.id}
                  section={section}
                  isSelected={selectedSection?.id === section.id}
                  onSelect={() => setSelectedSection(section)}
                  onToggleVisibility={() => toggleSectionVisibility(section.id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      {/* Content Editor */}
      <div className="flex-1 bg-white rounded-lg border border-primary-200 p-6 overflow-y-auto">
        {selectedSection ? (
          <SectionEditor
            section={selectedSection}
            content={sectionContent[selectedSection.id]}
            onContentChange={handleContentChange}
          />
        ) : (
          <div className="text-center text-primary-600 py-12">
            Select a section to edit its content
          </div>
        )}
      </div>
    </div>
  )
}