export interface DomainConfig {
  key: string
  label: string
  description: string
  defaultSections: SectionTemplate[]
}

export interface SectionTemplate {
  type: string
  title: string
  position: number
  defaultData: Record<string, any>
}

export const DOMAIN_CONFIGS: Record<string, DomainConfig> = {
  fullstack: {
    key: 'fullstack',
    label: 'Full-Stack Developer',
    description: 'Build end-to-end web applications',
    defaultSections: [
      {
        type: 'hero',
        title: 'Hero',
        position: 0,
        defaultData: {
          name: '',
          role: 'Full-Stack Developer',
          tagline: 'Building modern web applications',
          profileImage: '',
          email: '',
          github: '',
          linkedin: ''
        }
      },
      {
        type: 'tech-stack',
        title: 'Tech Stack',
        position: 1,
        defaultData: {
          technologies: [
            { name: 'React', category: 'frontend' },
            { name: 'Node.js', category: 'backend' },
            { name: 'PostgreSQL', category: 'database' }
          ]
        }
      },
      {
        type: 'projects',
        title: 'Projects',
        position: 2,
        defaultData: {
          projects: []
        }
      },
      {
        type: 'experience',
        title: 'Experience',
        position: 3,
        defaultData: {
          experiences: []
        }
      },
      {
        type: 'contact',
        title: 'Contact',
        position: 4,
        defaultData: {
          email: '',
          location: '',
          socialLinks: []
        }
      }
    ]
  },
  datascientist: {
    key: 'datascientist',
    label: 'Data Scientist',
    description: 'Analyze data and build ML models',
    defaultSections: [
      {
        type: 'hero',
        title: 'Hero',
        position: 0,
        defaultData: {
          name: '',
          role: 'Data Scientist',
          tagline: 'Turning data into insights',
          profileImage: '',
          email: '',
          github: '',
          linkedin: '',
          kaggle: ''
        }
      },
      {
        type: 'skills-tools',
        title: 'Skills & Tools',
        position: 1,
        defaultData: {
          tools: [
            'Python', 'R', 'SQL', 'TensorFlow', 'PyTorch', 'Pandas', 'Scikit-learn'
          ]
        }
      },
      {
        type: 'data-projects',
        title: 'Data Projects',
        position: 2,
        defaultData: {
          projects: []
        }
      },
      {
        type: 'metrics',
        title: 'Key Metrics',
        position: 3,
        defaultData: {
          metrics: [
            { label: 'Model Accuracy', value: '95%' },
            { label: 'Projects Completed', value: '12' }
          ]
        }
      },
      {
        type: 'publications',
        title: 'Publications & Blogs',
        position: 4,
        defaultData: {
          publications: []
        }
      },
      {
        type: 'contact',
        title: 'Contact',
        position: 5,
        defaultData: {
          email: '',
          location: '',
          openToRoles: true,
          socialLinks: []
        }
      }
    ]
  }
}