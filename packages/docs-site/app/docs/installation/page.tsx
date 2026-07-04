export default function InstallationPage() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h1>Installation</h1>
      <p>Get started with HikmaUI in minutes. Choose your preferred installation method.</p>

      <h2>Quick Start with CLI</h2>
      <p>The fastest way to get started is with the HikmaUI CLI:</p>

      <pre className="bg-muted p-4 rounded-lg">
        <code>npx @hikmaui/cli init</code>
      </pre>

      <p>This will set up HikmaUI in your project with all necessary configurations.</p>

      <h2>Manual Installation</h2>
      <p>Install the core and components packages:</p>

      <pre className="bg-muted p-4 rounded-lg">
        <code>npm install @hikmaui/core @hikmaui/components</code>
      </pre>

      <h2>Framework-Specific Setup</h2>
      <p>HikmaUI works with any React framework. See our framework-specific guides:</p>

      <ul>
        <li>Next.js</li>
        <li>Vite</li>
        <li>Create React App</li>
        <li>Remix</li>
      </ul>
    </div>
  )
}
