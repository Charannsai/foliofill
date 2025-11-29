export interface User {
  id: string
  username: string
  full_name: string
  primary_domain: string
  created_at: string
}

export interface Domain {
  id: string
  key: string
  label: string
  description: string
}

export interface Portfolio {
  id: string
  user_id: string
  domain_id: string
  is_published: boolean
  slug: string
  created_at: string
  updated_at: string
}

export interface Section {
  id: string
  portfolio_id: string
  type: string
  title: string
  position: number
  is_visible: boolean
  created_at: string
}

export interface SectionContent {
  id: string
  section_id: string
  data: Record<string, any>
  created_at: string
  updated_at: string
}

export interface Template {
  id: string
  name: string
  key: string
  is_default: boolean
  preview_image_url?: string
  status: 'active' | 'coming_soon'
}

export interface CustomDomain {
  id: string
  user_id: string
  domain: string
  status: string
  created_at: string
}