import { ComponentPreview } from '@/components/docs/ComponentPreview'
import { CodeBlock } from '@/components/docs/CodeBlock'

export default function SelectPage() {
  const basicUsage = `import { Select } from '@hikmaui/components'

export default function Example() {
  return (
    <Select>
      <option value="1">Option 1</option>
      <option value="2">Option 2</option>
      <option value="3">Option 3</option>
    </Select>
  )
}`

  const sizesCode = `import { Select } from '@hikmaui/components'

export default function Example() {
  return (
    <div className="space-y-4">
      <Select size="sm">
        <option>Small select</option>
      </Select>
      <Select size="md">
        <option>Medium select</option>
      </Select>
      <Select size="lg">
        <option>Large select</option>
      </Select>
    </div>
  )
}`

  const groupedCode = `import { Select } from '@hikmaui/components'

export default function Example() {
  return (
    <Select>
      <optgroup label="Fruits">
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
      </optgroup>
      <optgroup label="Vegetables">
        <option value="carrot">Carrot</option>
        <option value="broccoli">Broccoli</option>
        <option value="spinach">Spinach</option>
      </optgroup>
    </Select>
  )
}`

  const multipleCode = `import { Select } from '@hikmaui/components'

export default function Example() {
  return (
    <Select multiple size={4}>
      <option value="react">React</option>
      <option value="vue">Vue</option>
      <option value="angular">Angular</option>
      <option value="svelte">Svelte</option>
    </Select>
  )
}`

  const controlledCode = `import { Select } from '@hikmaui/components'
import { useState } from 'react'

export default function Example() {
  const [value, setValue] = useState('react')

  return (
    <div>
      <Select value={value} onChange={(e) => setValue(e.target.value)}>
        <option value="react">React</option>
        <option value="vue">Vue</option>
        <option value="angular">Angular</option>
      </Select>
      <p>Selected: {value}</p>
    </div>
  )
}`

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Select</h1>
          <p className="text-xl text-muted-foreground">
            A dropdown select component for choosing from a list of options.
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
        <CodeBlock code="hikma add select" language="bash" />

        <h2>Basic Usage</h2>
        <p>A simple select dropdown with options:</p>

        <ComponentPreview code={basicUsage}>
          <div className="max-w-md mx-auto">
            <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </select>
          </div>
        </ComponentPreview>

        <h2>Sizes</h2>
        <p>Three sizes to match your form design:</p>

        <ComponentPreview code={sizesCode}>
          <div className="max-w-md mx-auto space-y-4">
            <select className="flex h-8 w-full rounded-md border border-input bg-background px-2 py-1 text-xs ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <option>Small select</option>
            </select>
            <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <option>Medium select</option>
            </select>
            <select className="flex h-12 w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <option>Large select</option>
            </select>
          </div>
        </ComponentPreview>

        <h2>Grouped Options</h2>
        <p>Organize options with optgroup labels:</p>

        <ComponentPreview code={groupedCode}>
          <div className="max-w-md mx-auto">
            <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <optgroup label="Fruits">
                <option value="apple">Apple</option>
                <option value="banana">Banana</option>
                <option value="orange">Orange</option>
              </optgroup>
              <optgroup label="Vegetables">
                <option value="carrot">Carrot</option>
                <option value="broccoli">Broccoli</option>
                <option value="spinach">Spinach</option>
              </optgroup>
            </select>
          </div>
        </ComponentPreview>

        <h2>Multiple Selection</h2>
        <p>Allow selecting multiple options (use Ctrl/Cmd+Click):</p>

        <ComponentPreview code={multipleCode}>
          <div className="max-w-md mx-auto">
            <select
              multiple
              size={4}
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="react">React</option>
              <option value="vue">Vue</option>
              <option value="angular">Angular</option>
              <option value="svelte">Svelte</option>
            </select>
          </div>
        </ComponentPreview>

        <h2>Controlled Component</h2>
        <p>Control the select value with React state:</p>

        <ComponentPreview code={controlledCode}>
          <div className="max-w-md mx-auto space-y-3">
            <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <option value="react">React</option>
              <option value="vue">Vue</option>
              <option value="angular">Angular</option>
            </select>
            <p className="text-sm text-muted-foreground">
              Selected: (controlled by state)
            </p>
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
                <td className="p-2 font-mono">size</td>
                <td className="p-2 font-mono text-xs">'sm' | 'md' | 'lg'</td>
                <td className="p-2">'md'</td>
                <td className="p-2">Select size</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">variant</td>
                <td className="p-2 font-mono text-xs">'default' | 'filled' | 'flushed'</td>
                <td className="p-2">'default'</td>
                <td className="p-2">Visual style</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">disabled</td>
                <td className="p-2 font-mono text-xs">boolean</td>
                <td className="p-2">false</td>
                <td className="p-2">Disable select</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">multiple</td>
                <td className="p-2 font-mono text-xs">boolean</td>
                <td className="p-2">false</td>
                <td className="p-2">Allow multiple selection</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">value</td>
                <td className="p-2 font-mono text-xs">string | string[]</td>
                <td className="p-2">-</td>
                <td className="p-2">Controlled value</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">onChange</td>
                <td className="p-2 font-mono text-xs">(e) =&gt; void</td>
                <td className="p-2">-</td>
                <td className="p-2">Change handler</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Advanced: Custom Select</h2>
        <p>
          For more advanced use cases with custom styling, search, and multi-select with tags,
          consider using the <a href="/components/combobox">Combobox</a> component which provides
          full customization.
        </p>

        <h2>Accessibility</h2>
        <ul>
          <li>Native HTML select element</li>
          <li>Keyboard navigation (Arrow keys, Enter, Space)</li>
          <li>Screen reader support</li>
          <li>Label association</li>
          <li>Focus visible states</li>
        </ul>

        <h2>Related Components</h2>
        <ul>
          <li><a href="/components/combobox">Combobox</a> - Advanced select with search</li>
          <li><a href="/components/input">Input</a> - For text input</li>
          <li><a href="/components/radio">Radio</a> - For exclusive choices</li>
          <li><a href="/components/checkbox">Checkbox</a> - For multiple choices</li>
        </ul>
      </div>
    </div>
  )
}
