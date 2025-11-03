import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl text-center space-y-8">
        <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          HikmaUI
        </h1>

        <p className="text-2xl text-muted-foreground">
          Modern, Zero-Dependency UI Component Library
        </p>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          20 production-ready components built for React. Zero external dependencies,
          WCAG AA compliant, only 12KB core bundle.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/components"
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            View Components
          </Link>

          <Link
            href="/docs/installation"
            className="px-6 py-3 border border-border rounded-lg font-semibold hover:bg-muted transition-colors"
          >
            Get Started
          </Link>

          <a
            href="https://github.com/hikmaui/hikmaui"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-border rounded-lg font-semibold hover:bg-muted transition-colors"
          >
            GitHub
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12">
          <div className="space-y-2">
            <div className="text-4xl font-bold text-primary">20</div>
            <div className="text-sm text-muted-foreground">Components</div>
          </div>

          <div className="space-y-2">
            <div className="text-4xl font-bold text-primary">0</div>
            <div className="text-sm text-muted-foreground">Dependencies</div>
          </div>

          <div className="space-y-2">
            <div className="text-4xl font-bold text-primary">12KB</div>
            <div className="text-sm text-muted-foreground">Core Bundle</div>
          </div>

          <div className="space-y-2">
            <div className="text-4xl font-bold text-primary">100%</div>
            <div className="text-sm text-muted-foreground">TypeScript</div>
          </div>
        </div>

        <div className="pt-8">
          <p className="text-sm text-muted-foreground mb-2">Install with CLI</p>
          <div className="bg-muted px-4 py-3 rounded-lg font-mono text-sm">
            npm install -g @hikmaui/cli && hikma init
          </div>
        </div>
      </div>
    </div>
  )
}
