'use client'

import { ReactNode, useState } from 'react'
import { Code2, Eye, Smartphone, Tablet, Monitor } from 'lucide-react'
import { CodeBlock } from './CodeBlock'

interface ComponentPreviewProps {
  children: ReactNode
  code?: string
  className?: string
}

type ViewMode = 'preview' | 'code'
type DeviceSize = 'mobile' | 'tablet' | 'desktop'

export function ComponentPreview({ children, code, className = '' }: ComponentPreviewProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('preview')
  const [deviceSize, setDeviceSize] = useState<DeviceSize>('desktop')
  const [darkBg, setDarkBg] = useState(false)

  const deviceWidths = {
    mobile: 'max-w-sm',
    tablet: 'max-w-2xl',
    desktop: 'max-w-full',
  }

  return (
    <div className="my-6 rounded-lg border border-border bg-background overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-border px-4 py-2 bg-muted/30">
        {/* View Mode Toggle */}
        <div className="flex items-center gap-1 p-1 bg-background rounded-md border border-border">
          <button
            onClick={() => setViewMode('preview')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
              viewMode === 'preview'
                ? 'bg-muted text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Preview
          </button>
          {code && (
            <button
              onClick={() => setViewMode('code')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                viewMode === 'code'
                  ? 'bg-muted text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              Code
            </button>
          )}
        </div>

        {/* Device Size & Background Toggle (only in preview mode) */}
        {viewMode === 'preview' && (
          <div className="flex items-center gap-2">
            {/* Device Size Selector */}
            <div className="flex items-center gap-1 p-1 bg-background rounded-md border border-border">
              <button
                onClick={() => setDeviceSize('mobile')}
                className={`p-1.5 rounded transition-colors ${
                  deviceSize === 'mobile'
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Mobile"
              >
                <Smartphone className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setDeviceSize('tablet')}
                className={`p-1.5 rounded transition-colors ${
                  deviceSize === 'tablet'
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Tablet"
              >
                <Tablet className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setDeviceSize('desktop')}
                className={`p-1.5 rounded transition-colors ${
                  deviceSize === 'desktop'
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Desktop"
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Dark Background Toggle */}
            <button
              onClick={() => setDarkBg(!darkBg)}
              className="px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground rounded-md border border-border hover:bg-muted transition-colors"
            >
              {darkBg ? 'Light BG' : 'Dark BG'}
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`${className}`}>
        {viewMode === 'preview' ? (
          <div
            className={`p-8 flex items-center justify-center min-h-[300px] transition-colors ${
              darkBg ? 'bg-slate-900' : 'bg-background'
            }`}
          >
            <div className={`w-full ${deviceWidths[deviceSize]} transition-all duration-200`}>
              {children}
            </div>
          </div>
        ) : (
          code && <CodeBlock code={code} language="tsx" />
        )}
      </div>
    </div>
  )
}
