import Link from 'next/link'
import { Zap, Package, Accessibility, Code2, Palette, Rocket } from 'lucide-react'

export default function Home() {
  const features = [
    {
      icon: Package,
      title: 'Zero Dependencies',
      description: 'No external UI library dependencies. Only @hikmaui/core required.',
    },
    {
      icon: Accessibility,
      title: 'WCAG AA Compliant',
      description: 'Built with accessibility in mind. Keyboard navigation and screen readers.',
    },
    {
      icon: Code2,
      title: '100% TypeScript',
      description: 'Fully typed components with excellent IntelliSense support.',
    },
    {
      icon: Zap,
      title: 'Lightweight',
      description: 'Only 12KB core bundle. Tree-shakeable for optimal performance.',
    },
    {
      icon: Palette,
      title: 'Themeable',
      description: 'CSS variables for easy customization. Dark mode out of the box.',
    },
    {
      icon: Rocket,
      title: 'CLI Powered',
      description: 'Add components on demand with the powerful HikmaUI CLI.',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            HikmaUI
          </h1>

          <p className="text-2xl md:text-3xl text-muted-foreground">
            Modern, Zero-Dependency UI Component Library
          </p>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            20 production-ready components built for React. Zero external dependencies,
            WCAG AA compliant, only 12KB core bundle.
          </p>

          <div className="flex gap-4 justify-center flex-wrap pt-4">
            <Link
              href="/components"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity text-lg"
            >
              View Components
            </Link>

            <Link
              href="/docs/installation"
              className="px-8 py-4 border border-border rounded-lg font-semibold hover:bg-muted transition-colors text-lg"
            >
              Get Started
            </Link>

            <a
              href="https://github.com/hikmaui/hikmaui"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-border rounded-lg font-semibold hover:bg-muted transition-colors text-lg"
            >
              GitHub
            </a>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary">20</div>
              <div className="text-sm text-muted-foreground">Components</div>
            </div>

            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary">0</div>
              <div className="text-sm text-muted-foreground">Dependencies</div>
            </div>

            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary">12KB</div>
              <div className="text-sm text-muted-foreground">Core Bundle</div>
            </div>

            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">TypeScript</div>
            </div>
          </div>

          {/* CLI Install */}
          <div className="pt-12">
            <p className="text-sm text-muted-foreground mb-3">Install with CLI</p>
            <div className="bg-muted px-6 py-4 rounded-lg font-mono text-sm md:text-base">
              npm install -g @hikmaui/cli && hikma init
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 py-20 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why HikmaUI?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built for modern React applications with performance, accessibility, and developer experience in mind.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors"
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-20 border-t border-border">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to get started?</h2>
          <p className="text-lg text-muted-foreground">
            Install HikmaUI today and start building beautiful, accessible interfaces.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Link
              href="/docs/installation"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity text-lg"
            >
              Get Started
            </Link>
            <Link
              href="/components"
              className="px-8 py-4 border border-border rounded-lg font-semibold hover:bg-muted transition-colors text-lg"
            >
              Browse Components
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
