export default function MigrationPage() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h1>Migration Guide</h1>
      <p>Migrate to HikmaUI from other component libraries.</p>

      <h2>From shadcn/ui</h2>
      <p>HikmaUI shares many similarities with shadcn/ui. Key differences:</p>

      <ul>
        <li>Zero external dependencies (no Radix UI required)</li>
        <li>CLI with component management</li>
        <li>Built-in dark mode support</li>
        <li>Smaller bundle size</li>
      </ul>

      <h2>From Material UI</h2>
      <p>Moving from Material UI? Here's what you need to know:</p>

      <ul>
        <li>Similar component API</li>
        <li>CSS-in-JS vs CSS variables</li>
        <li>Component mapping guide</li>
      </ul>

      <h2>From Chakra UI</h2>
      <p>Migrating from Chakra UI:</p>

      <ul>
        <li>Theme system comparison</li>
        <li>Component prop differences</li>
        <li>Styling approach</li>
      </ul>
    </div>
  )
}
