'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { components, categories } from '@/lib/components'
import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

interface SidebarProps {
  className?: string
}

export function Sidebar({ className = '' }: SidebarProps) {
  const pathname = usePathname()
  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    'foundation',
    'overlay',
    'feedback',
    'navigation',
    'data-display',
  ])

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    )
  }

  const isActive = (href: string) => pathname === href

  return (
    <aside className={`w-64 border-r border-border bg-background ${className}`}>
      <div className="h-full overflow-y-auto py-6 px-4">
        <nav className="space-y-6">
          {/* Documentation Links */}
          <div>
            <h3 className="mb-2 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Getting Started
            </h3>
            <ul className="space-y-1">
              <li>
                <Link
                  href="/docs/installation"
                  className={`block px-2 py-1.5 rounded-md text-sm transition-colors ${
                    isActive('/docs/installation')
                      ? 'bg-muted text-foreground font-medium'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  Installation
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/getting-started"
                  className={`block px-2 py-1.5 rounded-md text-sm transition-colors ${
                    isActive('/docs/getting-started')
                      ? 'bg-muted text-foreground font-medium'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  Getting Started
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/migration"
                  className={`block px-2 py-1.5 rounded-md text-sm transition-colors ${
                    isActive('/docs/migration')
                      ? 'bg-muted text-foreground font-medium'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  Migration Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/cli"
                  className={`block px-2 py-1.5 rounded-md text-sm transition-colors ${
                    isActive('/docs/cli')
                      ? 'bg-muted text-foreground font-medium'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  CLI Reference
                </Link>
              </li>
            </ul>
          </div>

          {/* Components by Category */}
          <div>
            <h3 className="mb-2 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Components
            </h3>

            {Object.entries(categories).map(([key, category]) => {
              const categoryComponents = components.filter((c) => c.category === key)
              const isExpanded = expandedCategories.includes(key)

              return (
                <div key={key} className="mb-2">
                  <button
                    onClick={() => toggleCategory(key)}
                    className="w-full flex items-center justify-between px-2 py-1.5 rounded-md text-sm font-medium hover:bg-muted/50 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                      {category.name}
                    </span>
                    <span className="text-xs text-muted-foreground">{category.count}</span>
                  </button>

                  {isExpanded && (
                    <ul className="ml-6 mt-1 space-y-1">
                      {categoryComponents.map((component) => (
                        <li key={component.slug}>
                          <Link
                            href={`/components/${component.slug}`}
                            className={`block px-2 py-1.5 rounded-md text-sm transition-colors ${
                              isActive(`/components/${component.slug}`)
                                ? 'bg-muted text-foreground font-medium'
                                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                            }`}
                          >
                            {component.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
          </div>
        </nav>
      </div>
    </aside>
  )
}
