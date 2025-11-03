import { ComponentPreview } from '@/components/docs/ComponentPreview'
import { CodeBlock } from '@/components/docs/CodeBlock'

export default function ButtonPage() {
  const basicUsage = `import { Button } from '@hikmaui/components'

export default function Example() {
  return <Button>Click me</Button>
}`

  const variantsCode = `import { Button } from '@hikmaui/components'

export default function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  )
}`

  const sizesCode = `import { Button } from '@hikmaui/components'

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <Button size="xs">Extra Small</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra Large</Button>
    </div>
  )
}`

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Button</h1>
          <p className="text-xl text-muted-foreground">
            A versatile button component with multiple variants, sizes, and states.
          </p>
        </div>

        <div className="flex items-center gap-4 mb-8 p-4 bg-muted/50 rounded-lg">
          <div>
            <span className="text-sm font-medium">Version:</span>
            <span className="ml-2 text-sm text-muted-foreground">0.8.0</span>
          </div>
          <div className="h-4 w-px bg-border" />
          <div>
            <span className="text-sm font-medium">Category:</span>
            <span className="ml-2 text-sm text-muted-foreground">Foundation</span>
          </div>
          <div className="h-4 w-px bg-border" />
          <div>
            <span className="text-sm font-medium">Accessibility:</span>
            <span className="ml-2 text-sm text-muted-foreground">WCAG AA</span>
          </div>
        </div>

        <h2>Installation</h2>
        <p>Add the Button component to your project:</p>

        <CodeBlock
          code="hikma add button"
          language="bash"
        />

        <h2>Basic Usage</h2>
        <p>Import and use the Button component in your React application:</p>

        <ComponentPreview code={basicUsage}>
          <div className="flex justify-center">
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4">
              Click me
            </button>
          </div>
        </ComponentPreview>

        <h2>Variants</h2>
        <p>The Button component supports 6 different visual variants:</p>

        <ComponentPreview code={variantsCode}>
          <div className="flex flex-wrap gap-3 justify-center">
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4">
              Default
            </button>
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 py-2 px-4">
              Secondary
            </button>
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none border border-input hover:bg-accent hover:text-accent-foreground h-10 py-2 px-4">
              Outline
            </button>
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none hover:bg-accent hover:text-accent-foreground h-10 py-2 px-4">
              Ghost
            </button>
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none underline-offset-4 hover:underline text-primary h-10 py-2 px-4">
              Link
            </button>
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none bg-destructive text-destructive-foreground hover:bg-destructive/90 h-10 py-2 px-4">
              Destructive
            </button>
          </div>
        </ComponentPreview>

        <h2>Sizes</h2>
        <p>Choose from 5 different button sizes:</p>

        <ComponentPreview code={sizesCode}>
          <div className="flex items-center gap-3 justify-center flex-wrap">
            <button className="inline-flex items-center justify-center rounded-md text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none bg-primary text-primary-foreground hover:bg-primary/90 h-7 px-2">
              Extra Small
            </button>
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-3">
              Small
            </button>
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4">
              Medium
            </button>
            <button className="inline-flex items-center justify-center rounded-md text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8">
              Large
            </button>
            <button className="inline-flex items-center justify-center rounded-md text-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-10">
              Extra Large
            </button>
          </div>
        </ComponentPreview>

        <h2>Props</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Prop</th>
                <th className="text-left p-2">Type</th>
                <th className="text-left p-2">Default</th>
                <th className="text-left p-2">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2 font-mono">variant</td>
                <td className="p-2 font-mono text-xs">
                  'default' | 'secondary' | 'outline' | 'ghost' | 'link' | 'destructive'
                </td>
                <td className="p-2">'default'</td>
                <td className="p-2">Visual style variant</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">size</td>
                <td className="p-2 font-mono text-xs">'xs' | 'sm' | 'md' | 'lg' | 'xl'</td>
                <td className="p-2">'md'</td>
                <td className="p-2">Button size</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">disabled</td>
                <td className="p-2 font-mono text-xs">boolean</td>
                <td className="p-2">false</td>
                <td className="p-2">Disable the button</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">loading</td>
                <td className="p-2 font-mono text-xs">boolean</td>
                <td className="p-2">false</td>
                <td className="p-2">Show loading spinner</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Accessibility</h2>
        <p>The Button component is built with accessibility in mind:</p>
        <ul>
          <li>WCAG AA compliant color contrast ratios</li>
          <li>Keyboard navigation support</li>
          <li>Focus visible states</li>
          <li>Screen reader friendly</li>
          <li>Disabled state properly communicated</li>
        </ul>

        <h2>Related Components</h2>
        <ul>
          <li><a href="/components/input">Input</a> - For form input elements</li>
          <li><a href="/components/link">Link</a> - For navigation links</li>
        </ul>
      </div>
    </div>
  )
}
