export default function CliPage() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h1>CLI Reference</h1>
      <p>Complete reference for the HikmaUI CLI tool.</p>

      <h2>Installation</h2>
      <pre className="bg-muted p-4 rounded-lg">
        <code>npm install -g @hikmaui/cli</code>
      </pre>

      <h2>Commands</h2>

      <h3>init</h3>
      <p>Initialize HikmaUI in your project:</p>
      <pre className="bg-muted p-4 rounded-lg">
        <code>hikma init</code>
      </pre>

      <h3>add</h3>
      <p>Add a component to your project:</p>
      <pre className="bg-muted p-4 rounded-lg">
        <code>hikma add [component-name]</code>
      </pre>

      <h3>list</h3>
      <p>List all available components:</p>
      <pre className="bg-muted p-4 rounded-lg">
        <code>hikma list</code>
      </pre>

      <h3>update</h3>
      <p>Update a component to the latest version:</p>
      <pre className="bg-muted p-4 rounded-lg">
        <code>hikma update [component-name]</code>
      </pre>

      <h3>remove</h3>
      <p>Remove a component from your project:</p>
      <pre className="bg-muted p-4 rounded-lg">
        <code>hikma remove [component-name]</code>
      </pre>

      <h3>diff</h3>
      <p>Show differences between local and latest component versions:</p>
      <pre className="bg-muted p-4 rounded-lg">
        <code>hikma diff [component-name]</code>
      </pre>

      <h3>doctor</h3>
      <p>Check for common configuration issues:</p>
      <pre className="bg-muted p-4 rounded-lg">
        <code>hikma doctor</code>
      </pre>
    </div>
  )
}
