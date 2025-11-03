export default function GettingStartedPage() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h1>Getting Started</h1>
      <p>Learn how to use HikmaUI components in your React application.</p>

      <h2>Your First Component</h2>
      <p>After installation, you can start using components right away:</p>

      <pre className="bg-muted p-4 rounded-lg">
        <code>{`import { Button } from '@hikmaui/components'

function App() {
  return <Button>Click me</Button>
}`}</code>
      </pre>

      <h2>Adding Components with CLI</h2>
      <p>Use the CLI to add individual components to your project:</p>

      <pre className="bg-muted p-4 rounded-lg">
        <code>hikma add button</code>
      </pre>

      <h2>Customization</h2>
      <p>HikmaUI components are highly customizable. Learn about:</p>

      <ul>
        <li>CSS variables for theming</li>
        <li>Component variants</li>
        <li>Styling with Tailwind</li>
        <li>Dark mode support</li>
      </ul>
    </div>
  )
}
