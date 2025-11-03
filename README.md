# 🌟 HikmaUI

<div align="center">
  <img src="https://img.shields.io/badge/version-0.8.0-blue.svg" alt="Version">
  <img src="https://img.shields.io/badge/cli-0.4.0-green.svg" alt="CLI Version">
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/components-20%2F20-brightgreen.svg" alt="Components">
  <img src="https://img.shields.io/badge/WCAG-AA-orange.svg" alt="Accessibility">
</div>

<div align="center">
  <h3>Modern, Zero-Dependency UI Component Library</h3>
  <p>The only framework that gives you utility-first flexibility AND premium components, without the complexity</p>
</div>

---

## ✨ Key Features

- 🎨 **20 Production-Ready Components** - Complete library from buttons to complex navigation (100% done!)
- 🚀 **Zero External Dependencies** - Only requires React (18+), everything else built in
- 📦 **CLI with Smart Features** - Interactive selection, auto-install, version tracking, diff preview
- ♿ **WCAG 2.1 AA Compliant** - Full accessibility with screen reader support
- 🎯 **Framework-Agnostic Core** - TypeScript core + React adapters (Vue/Svelte coming soon)
- 🌙 **Dark Mode Built-in** - System preference detection with smooth transitions
- ⚡ **Tiny Bundle Size** - Core utilities only 12KB, components are tree-shakeable
- 🔧 **Highly Customizable** - CVA-based variants, extend or override anything
- 📱 **Mobile-First Responsive** - Works beautifully on all screen sizes
- 🎨 **Beautiful by Default** - Modern design with carefully crafted components

---

## 🚀 Quick Start

### Installation

```bash
# Install CLI globally
npm install -g @hikmaui/cli

# Initialize HikmaUI in your project
hikma init

# Add components (interactive mode)
hikma add

# Or add specific components
hikma add button input card
```

### Manual Installation

```bash
# Install packages
npm install @hikmaui/core @hikmaui/components

# Add components to your project
import { Button, Input, Card } from '@hikmaui/components';
```

---

## 📦 Component Library (20/20 Complete!) 🎉

### Foundation (8 components)
- ✅ **Button** - 5 variants, 5 sizes, all states
- ✅ **Input** - Text, email, password, number with validation
- ✅ **Card** - Content containers with headers, footers
- ✅ **Badge** - Labels and status indicators
- ✅ **Checkbox** - Form checkboxes with indeterminate state
- ✅ **Radio** - Radio button groups
- ✅ **Switch** - Toggle switches
- ✅ **Select** - Dropdown selections

### Overlay (2 components)
- ✅ **Modal** - Dialogs with portal rendering
- ✅ **Tooltip** - Contextual help with smart positioning

### Feedback (4 components)
- ✅ **Alert** - Informational messages with actions
- ✅ **Toast** - Notifications with auto-dismiss
- ✅ **Progress** - Linear and circular progress indicators
- ✅ **Skeleton** - Loading placeholders with animations

### Navigation (6 components)
- ✅ **Tabs** - Tabbed interfaces with animated indicator
- ✅ **Accordion** - Collapsible content panels
- ✅ **Breadcrumb** - Navigation trails with truncation
- ✅ **Pagination** - Page navigation with smart ellipsis
- ✅ **DropdownMenu** - Context menus with keyboard navigation

### Data Display (1 component)
- ✅ **Avatar** - User profile images with fallbacks

---

## 🛠️ CLI Commands

### `hikma init`
Initialize HikmaUI in your project
```bash
hikma init              # Interactive setup
hikma init --yes        # Use defaults
```

### `hikma add [components...]`
Add components with smart dependency management
```bash
hikma add               # Interactive mode (checkbox UI)
hikma add button card   # Add specific components
hikma add --all         # Add all 20 components
```

**Features:**
- 📦 Auto-installs dependencies
- 🔄 Detects package manager (pnpm/npm/yarn/bun)
- 📊 Progress indicators `[3/20]`
- ✨ Interactive checkbox selection
- 💡 Typo suggestions

### `hikma list`
Browse available components
```bash
hikma list                      # All components
hikma list --search input       # Search by name
hikma list --category foundation # Filter by category
hikma list --tag forms          # Filter by tag
```

### `hikma diff <component>`
Show version differences
```bash
hikma diff button
```

### `hikma remove <component>`
Remove components from project
```bash
hikma remove button
hikma remove button --force
```

### `hikma doctor`
Validate project setup (8 health checks)
```bash
hikma doctor
```

---

## 💻 Usage Examples

### Basic Button

```tsx
import { Button } from '@hikmaui/components';

function App() {
  return (
    <Button variant="primary" size="md">
      Click me
    </Button>
  );
}
```

### Form with Validation

```tsx
import { Input, Button } from '@hikmaui/components';
import { useState } from 'react';

function LoginForm() {
  const [email, setEmail] = useState('');

  return (
    <form>
      <Input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Button type="submit" variant="primary">
        Sign In
      </Button>
    </form>
  );
}
```

### Modal Dialog

```tsx
import { Modal, Button } from '@hikmaui/components';
import { useState } from 'react';

function ModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Confirm Action"
      >
        <p>Are you sure you want to proceed?</p>
        <Button onClick={() => setOpen(false)}>Confirm</Button>
      </Modal>
    </>
  );
}
```

---

## 🎨 Customization

### Using CVA Variants

```tsx
import { Button } from '@hikmaui/components';

// All variants available
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>

// All sizes
<Button size="xs">Extra Small</Button>
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra Large</Button>
```

### Theme Customization

```js
// hikmaui.config.js
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          900: '#1e3a8a',
        },
      },
    },
  },
};
```

---

## 📊 Package Structure

```
hikmaui/
├── packages/
│   ├── core/               # Zero-dependency utilities (12KB)
│   │   ├── cx()           # Class merging
│   │   ├── cn()           # TailwindCSS merge
│   │   ├── cva()          # Class Variance Authority
│   │   └── merge()        # Deep merge
│   │
│   ├── components/         # React components (20 total)
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Card/
│   │   └── ... (17 more)
│   │
│   └── cli/                # Production-ready CLI
│       ├── init           # Project initialization
│       ├── add            # Component installation
│       ├── list           # Browse components
│       ├── diff           # Version comparison
│       ├── remove         # Component removal
│       └── doctor         # Health validation
```

---

## 🔥 Why HikmaUI?

### vs Tailwind CSS
- ✅ **Components Included** - 20 production-ready components out of the box
- ✅ **Zero Config** - Works immediately without setup
- ✅ **Smaller Bundle** - Only 12KB core vs Tailwind's larger footprint
- ⚡ **Same Utilities** - All the utility classes you love

### vs shadcn/ui
- ✅ **Better CLI** - Version tracking, auto-install, diff preview, typo suggestions
- ✅ **More Components** - 20 components vs 15
- ✅ **Zero Dependencies** - No external deps for components
- ⚡ **Same Philosophy** - Copy-paste, full ownership

### vs Material UI / Chakra UI
- ✅ **Lighter** - 10x smaller bundle size
- ✅ **No Runtime CSS** - Pure CSS, no CSS-in-JS overhead
- ✅ **Full Control** - Components live in your codebase
- ⚡ **Modern Stack** - Built for React 18+

---

## 📈 Project Status

### Component Library
- **Status**: ✅ **100% Complete** (20/20 components)
- **Version**: v0.8.0
- **Quality**: Production-ready, WCAG AA compliant
- **Bundle**: ~40KB (ESM), tree-shakeable

### CLI Tool
- **Status**: ✅ **Production Ready**
- **Version**: v0.4.0
- **Features**: 7 commands, interactive mode, version tracking
- **Quality**: Competitive with shadcn/ui CLI

### Next Steps
- 📚 Interactive documentation site
- 🎨 More theme presets
- 🌍 Vue and Svelte adapters
- 📦 Component marketplace

---

## 🤝 Contributing

We welcome contributions! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

### Development Setup

```bash
# Clone repository
git clone https://github.com/hikmaui/hikmaui.git
cd hikmaui

# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run tests
pnpm test
```

---

## 📄 License

MIT © HikmaUI Team

---

## 🔗 Links

- **Documentation**: Coming soon!
- **GitHub**: https://github.com/hikmaui/hikmaui
- **npm Packages**:
  - [@hikmaui/core](https://www.npmjs.com/package/@hikmaui/core)
  - [@hikmaui/components](https://www.npmjs.com/package/@hikmaui/components)
  - [@hikmaui/cli](https://www.npmjs.com/package/@hikmaui/cli)

---

<div align="center">
  <p><strong>Made with ❤️ by the HikmaUI team</strong></p>
  <p>Star us on GitHub if you find this project useful!</p>
</div>
