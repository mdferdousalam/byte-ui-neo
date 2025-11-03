import { ComponentPreview } from '@/components/docs/ComponentPreview'
import { CodeBlock } from '@/components/docs/CodeBlock'

export default function CardPage() {
  const basicUsage = `import { Card } from '@hikmaui/components'

export default function Example() {
  return (
    <Card>
      <h3>Card Title</h3>
      <p>Card content goes here.</p>
    </Card>
  )
}`

  const variantsCode = `import { Card } from '@hikmaui/components'

export default function Example() {
  return (
    <div className="grid gap-4">
      <Card variant="elevated">
        <h3>Elevated Card</h3>
        <p>Has shadow for depth.</p>
      </Card>
      <Card variant="outlined">
        <h3>Outlined Card</h3>
        <p>Border with no shadow.</p>
      </Card>
      <Card variant="filled">
        <h3>Filled Card</h3>
        <p>Solid background color.</p>
      </Card>
    </div>
  )
}`

  const withHeaderCode = `import { Card, CardHeader, CardContent } from '@hikmaui/components'

export default function Example() {
  return (
    <Card>
      <CardHeader>
        <h3 className="text-xl font-semibold">Product Features</h3>
        <p className="text-sm text-muted-foreground">Everything you need</p>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          <li>✓ Feature one</li>
          <li>✓ Feature two</li>
          <li>✓ Feature three</li>
        </ul>
      </CardContent>
    </Card>
  )
}`

  const interactiveCode = `import { Card } from '@hikmaui/components'

export default function Example() {
  return (
    <Card
      hover
      clickable
      onClick={() => alert('Card clicked!')}
      className="cursor-pointer"
    >
      <h3 className="text-lg font-semibold mb-2">Interactive Card</h3>
      <p className="text-muted-foreground">Click me to see the action!</p>
    </Card>
  )
}`

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Card</h1>
          <p className="text-xl text-muted-foreground">
            A flexible container component for displaying content with elevation and borders.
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
            <span className="ml-2 text-sm text-muted-foreground">Data Display</span>
          </div>
          <div className="h-4 w-px bg-border" />
          <div>
            <span className="text-sm font-medium">Accessibility:</span>
            <span className="ml-2 text-muted-foreground">WCAG AA</span>
          </div>
        </div>

        <h2>Installation</h2>
        <CodeBlock code="hikma add card" language="bash" />

        <h2>Basic Usage</h2>
        <ComponentPreview code={basicUsage}>
          <div className="max-w-md mx-auto">
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-2">Card Title</h3>
              <p className="text-muted-foreground">Card content goes here.</p>
            </div>
          </div>
        </ComponentPreview>

        <h2>Variants</h2>
        <p>Three visual styles to match your design needs:</p>

        <ComponentPreview code={variantsCode}>
          <div className="max-w-md mx-auto space-y-4">
            <div className="rounded-lg border border-border bg-card p-6 shadow-md">
              <h3 className="text-lg font-semibold mb-2">Elevated Card</h3>
              <p className="text-muted-foreground">Has shadow for depth.</p>
            </div>
            <div className="rounded-lg border-2 border-border bg-card p-6">
              <h3 className="text-lg font-semibold mb-2">Outlined Card</h3>
              <p className="text-muted-foreground">Border with no shadow.</p>
            </div>
            <div className="rounded-lg bg-muted p-6">
              <h3 className="text-lg font-semibold mb-2">Filled Card</h3>
              <p className="text-muted-foreground">Solid background color.</p>
            </div>
          </div>
        </ComponentPreview>

        <h2>With Header and Footer</h2>
        <p>Compose cards with structured sections:</p>

        <ComponentPreview code={withHeaderCode}>
          <div className="max-w-md mx-auto">
            <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
              <div className="border-b border-border bg-muted/50 p-6">
                <h3 className="text-xl font-semibold">Product Features</h3>
                <p className="text-sm text-muted-foreground">Everything you need</p>
              </div>
              <div className="p-6">
                <ul className="space-y-2">
                  <li>✓ Feature one</li>
                  <li>✓ Feature two</li>
                  <li>✓ Feature three</li>
                </ul>
              </div>
            </div>
          </div>
        </ComponentPreview>

        <h2>Interactive Card</h2>
        <p>Make cards interactive with hover effects and click handlers:</p>

        <ComponentPreview code={interactiveCode}>
          <div className="max-w-md mx-auto">
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm cursor-pointer transition-all hover:shadow-md hover:border-primary">
              <h3 className="text-lg font-semibold mb-2">Interactive Card</h3>
              <p className="text-muted-foreground">Click me to see the action!</p>
            </div>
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
                <td className="p-2 font-mono text-xs">'elevated' | 'outlined' | 'filled'</td>
                <td className="p-2">'elevated'</td>
                <td className="p-2">Visual style variant</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">hover</td>
                <td className="p-2 font-mono text-xs">boolean</td>
                <td className="p-2">false</td>
                <td className="p-2">Enable hover effects</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">clickable</td>
                <td className="p-2 font-mono text-xs">boolean</td>
                <td className="p-2">false</td>
                <td className="p-2">Add cursor pointer</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">padding</td>
                <td className="p-2 font-mono text-xs">'none' | 'sm' | 'md' | 'lg'</td>
                <td className="p-2">'md'</td>
                <td className="p-2">Internal padding size</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Subcomponents</h2>
        <ul>
          <li><strong>CardHeader</strong> - Header section with title and description</li>
          <li><strong>CardContent</strong> - Main content area</li>
          <li><strong>CardFooter</strong> - Footer section for actions</li>
        </ul>

        <h2>Accessibility</h2>
        <ul>
          <li>Semantic HTML structure</li>
          <li>Keyboard accessible when interactive</li>
          <li>Proper focus management</li>
          <li>ARIA labels for interactive cards</li>
        </ul>

        <h2>Related Components</h2>
        <ul>
          <li><a href="/components/modal">Modal</a> - For dialogs and overlays</li>
          <li><a href="/components/sheet">Sheet</a> - For side panels</li>
        </ul>
      </div>
    </div>
  )
}
