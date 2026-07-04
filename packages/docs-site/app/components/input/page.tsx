import { ComponentPreview } from '@/components/docs/ComponentPreview'
import { CodeBlock } from '@/components/docs/CodeBlock'

export default function InputPage() {
  const basicUsage = `import { Input } from '@hikmaui/components'

export default function Example() {
  return <Input placeholder="Enter your email..." />
}`

  const variantsCode = `import { Input } from '@hikmaui/components'

export default function Example() {
  return (
    <div className="space-y-4">
      <Input variant="default" placeholder="Default variant" />
      <Input variant="filled" placeholder="Filled variant" />
      <Input variant="flushed" placeholder="Flushed variant" />
    </div>
  )
}`

  const sizesCode = `import { Input } from '@hikmaui/components'

export default function Example() {
  return (
    <div className="space-y-4">
      <Input size="sm" placeholder="Small input" />
      <Input size="md" placeholder="Medium input" />
      <Input size="lg" placeholder="Large input" />
    </div>
  )
}`

  const withLabelCode = `import { Input } from '@hikmaui/components'

export default function Example() {
  return (
    <div className="space-y-2">
      <label htmlFor="email" className="text-sm font-medium">
        Email Address
      </label>
      <Input
        id="email"
        type="email"
        placeholder="you@example.com"
      />
      <p className="text-sm text-muted-foreground">
        We'll never share your email.
      </p>
    </div>
  )
}`

  const statesCode = `import { Input } from '@hikmaui/components'

export default function Example() {
  return (
    <div className="space-y-4">
      <Input placeholder="Normal state" />
      <Input placeholder="Disabled state" disabled />
      <Input placeholder="Error state" error />
      <Input placeholder="Read-only state" readOnly value="Read-only value" />
    </div>
  )
}`

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Input</h1>
          <p className="text-xl text-muted-foreground">
            A text input field with multiple variants, sizes, and validation states.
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
        <p>Add the Input component to your project:</p>

        <CodeBlock code="hikma add input" language="bash" />

        <h2>Basic Usage</h2>
        <p>Import and use the Input component:</p>

        <ComponentPreview code={basicUsage}>
          <div className="max-w-md mx-auto">
            <input
              type="text"
              placeholder="Enter your email..."
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
        </ComponentPreview>

        <h2>Variants</h2>
        <p>The Input component supports 3 different visual styles:</p>

        <ComponentPreview code={variantsCode}>
          <div className="max-w-md mx-auto space-y-4">
            <input
              type="text"
              placeholder="Default variant"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
            <input
              type="text"
              placeholder="Filled variant"
              className="flex h-10 w-full rounded-md border-0 bg-muted px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <input
              type="text"
              placeholder="Flushed variant"
              className="flex h-10 w-full border-b border-input bg-transparent px-0 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-primary"
            />
          </div>
        </ComponentPreview>

        <h2>Sizes</h2>
        <p>Choose from 3 different input sizes:</p>

        <ComponentPreview code={sizesCode}>
          <div className="max-w-md mx-auto space-y-4">
            <input
              type="text"
              placeholder="Small input"
              className="flex h-8 w-full rounded-md border border-input bg-background px-2 py-1 text-xs ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
            <input
              type="text"
              placeholder="Medium input"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
            <input
              type="text"
              placeholder="Large input"
              className="flex h-12 w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
          </div>
        </ComponentPreview>

        <h2>With Label</h2>
        <p>Complete form field with label and helper text:</p>

        <ComponentPreview code={withLabelCode}>
          <div className="max-w-md mx-auto space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
            <p className="text-sm text-muted-foreground">
              We'll never share your email.
            </p>
          </div>
        </ComponentPreview>

        <h2>States</h2>
        <p>Different input states for various use cases:</p>

        <ComponentPreview code={statesCode}>
          <div className="max-w-md mx-auto space-y-4">
            <input
              type="text"
              placeholder="Normal state"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
            <input
              type="text"
              placeholder="Disabled state"
              disabled
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
            <input
              type="text"
              placeholder="Error state"
              className="flex h-10 w-full rounded-md border-2 border-destructive bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive focus-visible:ring-offset-2"
            />
            <input
              type="text"
              placeholder="Read-only state"
              readOnly
              value="Read-only value"
              className="flex h-10 w-full rounded-md border border-input bg-muted px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none"
            />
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
                <td className="p-2 font-mono text-xs">'default' | 'filled' | 'flushed'</td>
                <td className="p-2">'default'</td>
                <td className="p-2">Visual style variant</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">size</td>
                <td className="p-2 font-mono text-xs">'sm' | 'md' | 'lg'</td>
                <td className="p-2">'md'</td>
                <td className="p-2">Input size</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">error</td>
                <td className="p-2 font-mono text-xs">boolean</td>
                <td className="p-2">false</td>
                <td className="p-2">Show error state</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">disabled</td>
                <td className="p-2 font-mono text-xs">boolean</td>
                <td className="p-2">false</td>
                <td className="p-2">Disable input</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">type</td>
                <td className="p-2 font-mono text-xs">string</td>
                <td className="p-2">'text'</td>
                <td className="p-2">HTML input type</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Accessibility</h2>
        <ul>
          <li>Proper label association with htmlFor attribute</li>
          <li>ARIA attributes for error states</li>
          <li>Keyboard navigation support</li>
          <li>Focus visible states</li>
          <li>Screen reader friendly</li>
        </ul>

        <h2>Related Components</h2>
        <ul>
          <li><a href="/components/textarea">Textarea</a> - For multi-line text input</li>
          <li><a href="/components/select">Select</a> - For dropdown selection</li>
          <li><a href="/components/checkbox">Checkbox</a> - For boolean input</li>
        </ul>
      </div>
    </div>
  )
}
