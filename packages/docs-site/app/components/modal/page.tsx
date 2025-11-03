import { ComponentPreview } from '@/components/docs/ComponentPreview'
import { CodeBlock } from '@/components/docs/CodeBlock'

export default function ModalPage() {
  const basicUsage = `import { Modal, useModal } from '@hikmaui/components'

export default function Example() {
  const { isOpen, open, close } = useModal()

  return (
    <>
      <button onClick={open}>Open Modal</button>
      <Modal isOpen={isOpen} onClose={close}>
        <h2>Modal Title</h2>
        <p>This is the modal content.</p>
      </Modal>
    </>
  )
}`

  const sizesCode = `import { Modal, useModal } from '@hikmaui/components'

export default function Example() {
  const sm = useModal()
  const md = useModal()
  const lg = useModal()

  return (
    <>
      <button onClick={sm.open}>Small Modal</button>
      <button onClick={md.open}>Medium Modal</button>
      <button onClick={lg.open}>Large Modal</button>

      <Modal size="sm" isOpen={sm.isOpen} onClose={sm.close}>
        <h3>Small Modal</h3>
      </Modal>
      <Modal size="md" isOpen={md.isOpen} onClose={md.close}>
        <h3>Medium Modal</h3>
      </Modal>
      <Modal size="lg" isOpen={lg.isOpen} onClose={lg.close}>
        <h3>Large Modal</h3>
      </Modal>
    </>
  )
}`

  const withHeaderCode = `import { Modal, ModalHeader, ModalBody, ModalFooter, useModal } from '@hikmaui/components'

export default function Example() {
  const { isOpen, open, close } = useModal()

  return (
    <>
      <button onClick={open}>Open Modal</button>
      <Modal isOpen={isOpen} onClose={close}>
        <ModalHeader>
          <h2>Confirm Action</h2>
        </ModalHeader>
        <ModalBody>
          <p>Are you sure you want to proceed with this action?</p>
        </ModalBody>
        <ModalFooter>
          <button onClick={close}>Cancel</button>
          <button onClick={close}>Confirm</button>
        </ModalFooter>
      </Modal>
    </>
  )
}`

  const preventCloseCode = `import { Modal, useModal } from '@hikmaui/components'

export default function Example() {
  const { isOpen, open, close } = useModal()

  return (
    <>
      <button onClick={open}>Open Modal</button>
      <Modal
        isOpen={isOpen}
        onClose={close}
        closeOnOverlayClick={false}
        closeOnEsc={false}
      >
        <h3>Cannot be closed by clicking outside</h3>
        <p>Use the close button to dismiss.</p>
        <button onClick={close}>Close</button>
      </Modal>
    </>
  )
}`

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Modal</h1>
          <p className="text-xl text-muted-foreground">
            A dialog overlay component for displaying content above the main page.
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
            <span className="ml-2 text-muted-foreground">Overlay</span>
          </div>
          <div className="h-4 w-px bg-border" />
          <div>
            <span className="text-sm font-medium">Accessibility:</span>
            <span className="ml-2 text-sm text-muted-foreground">WCAG AA</span>
          </div>
        </div>

        <h2>Installation</h2>
        <CodeBlock code="hikma add modal" language="bash" />

        <h2>Basic Usage</h2>
        <p>Use the <code>useModal</code> hook for state management:</p>

        <ComponentPreview code={basicUsage}>
          <div className="text-center">
            <div className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4">
              Open Modal (Click to see demo)
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Modal functionality requires JavaScript interaction
            </p>
          </div>
        </ComponentPreview>

        <h2>Sizes</h2>
        <p>Three modal sizes to fit different content needs:</p>

        <ComponentPreview code={sizesCode}>
          <div className="flex gap-3 justify-center flex-wrap">
            <div className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4">
              Small Modal
            </div>
            <div className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4">
              Medium Modal
            </div>
            <div className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4">
              Large Modal
            </div>
          </div>
        </ComponentPreview>

        <h2>With Header and Footer</h2>
        <p>Compose modals with structured sections:</p>

        <ComponentPreview code={withHeaderCode}>
          <div className="text-center">
            <div className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4">
              Open Structured Modal
            </div>
          </div>
        </ComponentPreview>

        <h2>Prevent Close</h2>
        <p>Control when the modal can be dismissed:</p>

        <ComponentPreview code={preventCloseCode}>
          <div className="text-center">
            <div className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4">
              Open Modal (No Outside Click)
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
                <td className="p-2 font-mono">isOpen</td>
                <td className="p-2 font-mono text-xs">boolean</td>
                <td className="p-2">false</td>
                <td className="p-2">Control modal visibility</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">onClose</td>
                <td className="p-2 font-mono text-xs">() =&gt; void</td>
                <td className="p-2">-</td>
                <td className="p-2">Close handler</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">size</td>
                <td className="p-2 font-mono text-xs">'sm' | 'md' | 'lg' | 'full'</td>
                <td className="p-2">'md'</td>
                <td className="p-2">Modal width</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">closeOnOverlayClick</td>
                <td className="p-2 font-mono text-xs">boolean</td>
                <td className="p-2">true</td>
                <td className="p-2">Close on backdrop click</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">closeOnEsc</td>
                <td className="p-2 font-mono text-xs">boolean</td>
                <td className="p-2">true</td>
                <td className="p-2">Close on Escape key</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">showCloseButton</td>
                <td className="p-2 font-mono text-xs">boolean</td>
                <td className="p-2">true</td>
                <td className="p-2">Show X button</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>useModal Hook</h2>
        <p>Helper hook for managing modal state:</p>

        <CodeBlock
          code={`const { isOpen, open, close, toggle } = useModal(initialState)`}
          language="typescript"
        />

        <h2>Subcomponents</h2>
        <ul>
          <li><strong>ModalHeader</strong> - Header with title and close button</li>
          <li><strong>ModalBody</strong> - Main content area with padding</li>
          <li><strong>ModalFooter</strong> - Footer for action buttons</li>
        </ul>

        <h2>Accessibility</h2>
        <ul>
          <li>Focus trap within modal</li>
          <li>Escape key to close</li>
          <li>ARIA dialog role</li>
          <li>Focus returns to trigger element</li>
          <li>Screen reader announcements</li>
          <li>Body scroll lock when open</li>
        </ul>

        <h2>Related Components</h2>
        <ul>
          <li><a href="/components/drawer">Drawer</a> - For slide-in panels</li>
          <li><a href="/components/popover">Popover</a> - For contextual overlays</li>
          <li><a href="/components/alert-dialog">AlertDialog</a> - For confirmation dialogs</li>
        </ul>
      </div>
    </div>
  )
}
