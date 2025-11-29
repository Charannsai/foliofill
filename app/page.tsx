import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brown-50 to-primary-50">
      <nav className="border-b border-primary-200 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-xl text-primary-900">Folio</div>
            <div className="flex gap-4">
              <Link href="/auth/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/auth/signup">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-primary-900 mb-6">
            Domain-based portfolio builder
          </h1>
          <p className="text-xl text-primary-700 mb-8 max-w-2xl mx-auto">
            Drag, drop, and ship your portfolio on a subdomain. Choose your domain, customize your sections, and publish in minutes.
          </p>
          
          <div className="flex gap-4 justify-center mb-16">
            <Link href="/auth/signup">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link href="/demo">
              <Button variant="outline" size="lg">View Demo</Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-primary-200">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <span className="text-primary-900 font-bold">1</span>
              </div>
              <h3 className="font-semibold text-primary-900 mb-2">Choose your domain</h3>
              <p className="text-primary-600">Select from Full-Stack Developer, Data Scientist, and more</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm border border-primary-200">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <span className="text-primary-900 font-bold">2</span>
              </div>
              <h3 className="font-semibold text-primary-900 mb-2">Fill in your info</h3>
              <p className="text-primary-600">Drag and drop sections, customize content for your field</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm border border-primary-200">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <span className="text-primary-900 font-bold">3</span>
              </div>
              <h3 className="font-semibold text-primary-900 mb-2">Publish to subdomain</h3>
              <p className="text-primary-600">Get your portfolio live at username.folio.com</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}