import { PortfolioSection } from '@/components/portfolio/portfolio-section'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

const demoSections = [
  {
    id: 'hero',
    type: 'hero',
    title: 'Hero',
    position: 0,
    is_visible: true,
    section_content: [{
      data: {
        name: 'Alex Johnson',
        role: 'Full-Stack Developer',
        tagline: 'Building modern web applications with React, Node.js, and cloud technologies',
        profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
        email: 'alex@example.com',
        github: 'https://github.com/alexjohnson',
        linkedin: 'https://linkedin.com/in/alexjohnson'
      }
    }]
  },
  {
    id: 'tech-stack',
    type: 'tech-stack',
    title: 'Tech Stack',
    position: 1,
    is_visible: true,
    section_content: [{
      data: {
        technologies: [
          { name: 'React', category: 'frontend' },
          { name: 'TypeScript', category: 'frontend' },
          { name: 'Next.js', category: 'frontend' },
          { name: 'Node.js', category: 'backend' },
          { name: 'Express', category: 'backend' },
          { name: 'Python', category: 'backend' },
          { name: 'PostgreSQL', category: 'database' },
          { name: 'MongoDB', category: 'database' },
          { name: 'Redis', category: 'database' }
        ]
      }
    }]
  },
  {
    id: 'projects',
    type: 'projects',
    title: 'Featured Projects',
    position: 2,
    is_visible: true,
    section_content: [{
      data: {
        projects: [
          {
            name: 'E-Commerce Platform',
            description: 'A full-stack e-commerce solution with React, Node.js, and Stripe integration. Features include user authentication, product catalog, shopping cart, and order management.',
            tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
            github: 'https://github.com/alexjohnson/ecommerce',
            demo: 'https://ecommerce-demo.com'
          },
          {
            name: 'Task Management App',
            description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
            tech: ['Next.js', 'Socket.io', 'MongoDB', 'Tailwind CSS'],
            github: 'https://github.com/alexjohnson/taskapp',
            demo: 'https://taskapp-demo.com'
          },
          {
            name: 'Weather Dashboard',
            description: 'A responsive weather dashboard that displays current conditions and forecasts using multiple weather APIs with beautiful data visualizations.',
            tech: ['React', 'Chart.js', 'Weather API', 'Vercel'],
            github: 'https://github.com/alexjohnson/weather',
            demo: 'https://weather-demo.com'
          }
        ]
      }
    }]
  },
  {
    id: 'contact',
    type: 'contact',
    title: 'Get In Touch',
    position: 3,
    is_visible: true,
    section_content: [{
      data: {
        email: 'alex@example.com',
        location: 'San Francisco, CA',
        openToRoles: true
      }
    }]
  }
]

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Demo Header */}
      <div className="bg-primary-900 text-white py-4">
        <div className="max-w-4xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-white hover:bg-primary-800">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div>
              <h1 className="font-semibold">Portfolio Demo</h1>
              <p className="text-sm text-primary-200">Full-Stack Developer Template</p>
            </div>
          </div>
          <Link href="/auth/signup">
            <Button variant="secondary" size="sm">
              Create Your Own
            </Button>
          </Link>
        </div>
      </div>

      {/* Demo Portfolio */}
      {demoSections.map((section) => (
        <PortfolioSection
          key={section.id}
          section={section}
          content={section.section_content[0]}
        />
      ))}
      
      {/* Demo Footer */}
      <footer className="bg-primary-900 text-white py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="mb-4">
            <h3 className="text-lg font-semibold mb-2">Ready to create your own portfolio?</h3>
            <Link href="/auth/signup">
              <Button variant="secondary">
                Get Started for Free
              </Button>
            </Link>
          </div>
          <p className="text-primary-200">
            Built with{' '}
            <Link href="/" className="text-white hover:underline font-medium">
              Folio
            </Link>
          </p>
        </div>
      </footer>
    </div>
  )
}