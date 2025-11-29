import { notFound } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase'
import { PortfolioSection } from '@/components/portfolio/portfolio-section'

interface PageProps {
  params: {
    username: string
  }
}

export default async function PublicPortfolioPage({ params }: PageProps) {
  const supabase = await createServerSupabaseClient()
  const { username } = await params

  // Get user by username
  const { data: user } = await supabase
    .from('users')
    .select('*')
    .eq('username', username)
    .single()

  if (!user) {
    notFound()
  }

  // Get published portfolio
  const { data: portfolio } = await supabase
    .from('portfolios')
    .select('*')
    .eq('user_id', user.id)
    .eq('is_published', true)
    .single()

  if (!portfolio) {
    notFound()
  }

  // Get visible sections with content
  const { data: sections } = await supabase
    .from('sections')
    .select(`
      *,
      section_content (*)
    `)
    .eq('portfolio_id', portfolio.id)
    .eq('is_visible', true)
    .order('position')

  if (!sections) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      {sections.map((section) => (
        <PortfolioSection
          key={section.id}
          section={section}
          content={section.section_content?.[0]}
        />
      ))}
      
      {/* Footer */}
      <footer className="bg-primary-900 text-white py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-primary-200">
            Built with{' '}
            <a
              href="/"
              className="text-white hover:underline font-medium"
              target="_blank"
              rel="noopener noreferrer"
            >
              Folio
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}

export async function generateMetadata({ params }: PageProps) {
  const supabase = await createServerSupabaseClient()
  const { username } = await params

  const { data: user } = await supabase
    .from('users')
    .select('*')
    .eq('username', username)
    .single()

  if (!user) {
    return {
      title: 'Portfolio Not Found',
    }
  }

  return {
    title: `${user.full_name} - Portfolio`,
    description: `${user.full_name}'s professional portfolio`,
  }
}