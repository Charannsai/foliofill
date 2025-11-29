import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ExternalLink, Github, Mail, MapPin } from 'lucide-react'
import Image from 'next/image'

interface PortfolioSectionProps {
  section: any
  content: any
}

export function PortfolioSection({ section, content }: PortfolioSectionProps) {
  const data = content?.data || {}

  const renderHeroSection = () => (
    <section className="text-center py-20 bg-gradient-to-br from-brown-50 to-primary-50">
      <div className="max-w-4xl mx-auto px-4">
        {data.profileImage && (
          <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden">
            <Image
              src={data.profileImage}
              alt={data.name || 'Profile'}
              width={128}
              height={128}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <h1 className="text-5xl font-bold text-primary-900 mb-4">{data.name}</h1>
        <h2 className="text-2xl text-primary-700 mb-6">{data.role}</h2>
        <p className="text-xl text-primary-600 mb-8 max-w-2xl mx-auto">{data.tagline}</p>
        
        <div className="flex gap-4 justify-center flex-wrap">
          {data.email && (
            <Button asChild>
              <a href={`mailto:${data.email}`}>
                <Mail className="w-4 h-4 mr-2" />
                Contact
              </a>
            </Button>
          )}
          {data.github && (
            <Button variant="outline" asChild>
              <a href={data.github} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </a>
            </Button>
          )}
          {data.linkedin && (
            <Button variant="outline" asChild>
              <a href={data.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </Button>
          )}
          {data.kaggle && (
            <Button variant="outline" asChild>
              <a href={data.kaggle} target="_blank" rel="noopener noreferrer">
                Kaggle
              </a>
            </Button>
          )}
        </div>
      </div>
    </section>
  )

  const renderTechStackSection = () => (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary-900 mb-8 text-center">{section.title}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {['frontend', 'backend', 'database'].map(category => {
            const techs = (data.technologies || []).filter((tech: any) => tech.category === category)
            if (techs.length === 0) return null
            
            return (
              <Card key={category}>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-primary-900 mb-4 capitalize">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {techs.map((tech: any, index: number) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )

  const renderSkillsToolsSection = () => (
    <section className="py-16 bg-primary-25">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary-900 mb-8 text-center">{section.title}</h2>
        <div className="flex flex-wrap gap-3 justify-center">
          {(data.tools || []).map((tool: string, index: number) => (
            <span
              key={index}
              className="px-4 py-2 bg-white border border-primary-200 rounded-lg text-primary-800 font-medium"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  )

  const renderProjectsSection = () => (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary-900 mb-8 text-center">{section.title}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {(data.projects || []).map((project: any, index: number) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-primary-900 mb-3">{project.name}</h3>
                <p className="text-primary-700 mb-4">{project.description}</p>
                
                {project.tech && project.tech.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech: string, techIndex: number) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                
                <div className="flex gap-3">
                  {project.github && (
                    <Button size="sm" variant="outline" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  )}
                  {project.demo && (
                    <Button size="sm" asChild>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )

  const renderMetricsSection = () => (
    <section className="py-16 bg-primary-25">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary-900 mb-8 text-center">{section.title}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {(data.metrics || []).map((metric: any, index: number) => (
            <Card key={index} className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary-900 mb-2">{metric.value}</div>
                <div className="text-primary-700">{metric.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )

  const renderContactSection = () => (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-primary-900 mb-8">{section.title}</h2>
        <div className="space-y-4">
          {data.email && (
            <div className="flex items-center justify-center gap-2 text-primary-700">
              <Mail className="w-5 h-5" />
              <a href={`mailto:${data.email}`} className="hover:text-primary-900">
                {data.email}
              </a>
            </div>
          )}
          {data.location && (
            <div className="flex items-center justify-center gap-2 text-primary-700">
              <MapPin className="w-5 h-5" />
              <span>{data.location}</span>
            </div>
          )}
          {data.openToRoles && (
            <div className="inline-block px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              Open to new opportunities
            </div>
          )}
        </div>
      </div>
    </section>
  )

  const renderGenericSection = () => (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary-900 mb-8 text-center">{section.title}</h2>
        <div className="prose prose-primary max-w-none">
          <pre className="bg-primary-50 p-4 rounded-lg overflow-auto">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      </div>
    </section>
  )

  switch (section.type) {
    case 'hero':
      return renderHeroSection()
    case 'tech-stack':
      return renderTechStackSection()
    case 'skills-tools':
      return renderSkillsToolsSection()
    case 'projects':
    case 'data-projects':
      return renderProjectsSection()
    case 'metrics':
      return renderMetricsSection()
    case 'contact':
      return renderContactSection()
    default:
      return renderGenericSection()
  }
}