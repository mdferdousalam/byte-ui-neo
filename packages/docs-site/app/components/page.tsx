import Link from 'next/link'
import { components, categories } from '@/lib/components'

export default function ComponentsPage() {
  return (
    <div className="container mx-auto p-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Components</h1>
        <p className="text-lg text-muted-foreground">
          Browse all 20 production-ready components with live examples.
        </p>
      </div>

      {Object.entries(categories).map(([key, category]) => {
        const categoryComponents = components.filter((c) => c.category === key)

        if (categoryComponents.length === 0) return null

        return (
          <section key={key} className="mb-12">
            <h2 className="text-2xl font-semibold mb-2">{category.name}</h2>
            <p className="text-muted-foreground mb-6">{category.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryComponents.map((component) => (
                <Link
                  key={component.slug}
                  href={`/components/${component.slug}`}
                  className="border border-border rounded-lg p-6 hover:border-primary transition-colors"
                >
                  <h3 className="text-xl font-semibold mb-2">{component.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{component.description}</p>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="px-2 py-1 bg-muted rounded">
                      {component.complexity}
                    </span>
                    <span>{component.examples} examples</span>
                    <span>{component.accessibility}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
