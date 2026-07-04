# 🌟 HikmaUI

<div align="center">
  <img src="https://img.shields.io/badge/components-0.9.0-blue.svg" alt="components version">
  <img src="https://img.shields.io/badge/core-0.3.1-blue.svg" alt="core version">
  <img src="https://img.shields.io/badge/cli-0.4.1-green.svg" alt="cli version">
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/WCAG-2.1%20AA-orange.svg" alt="Accessibility">
</div>

<div align="center">
  <h3>Modern, zero-runtime-dependency UI toolkit for React</h3>
  <p>Utility-first CSS + a copy-paste-friendly component library, with a zero-dependency core.</p>
</div>

---

## What's in this repo

HikmaUI is a **pnpm + Turborepo monorepo** with two systems:

| System | Location | npm | Purpose |
|---|---|---|---|
| **Modern (@hikmaui/\*)** | `packages/` | `@hikmaui/core`, `@hikmaui/components`, `@hikmaui/cli`, `@hikmaui/postcss`, `@hikmaui/vite` | TypeScript core (JIT utilities + `cx`/`cn`/`cva`) and 20 idiomatic React components |
| **Legacy (byte-ui-neo)** | `src/` | `byte-ui-neo` | The original Sass + vanilla-JS framework (maintenance only) |

New work targets the modern `@hikmaui/*` packages.

---

## Features

- 🧩 **20 React components** — Button, Input, Card, Badge, Checkbox, Radio, Switch, Select, Modal, Alert, Toast, Avatar, Tooltip, DropdownMenu, Tabs, Accordion, Breadcrumb, Pagination, Progress, Skeleton.
- 🚀 **Zero runtime dependencies** — components depend only on `react` and `react-dom` (peers). Styling and variants use the in-house `cva`/`cx`/`cn` in `@hikmaui/core` — no `class-variance-authority`, `clsx`, or `tailwind-merge`.
- ♿ **WCAG 2.1 AA-minded** — built-in focus trapping, keyboard navigation, and ARIA wiring via internal hooks.
- 🎛️ **CLI** — `@hikmaui/cli` scaffolds config and copies components into your project (shadcn-style).
- 🌙 **Dark mode & theming** — configurable design tokens via `hikma.config.js`.
- 🔒 **Fully typed** — every package ships `.d.ts` declarations.

---

## Installation

```bash
# Components + core (peers: react, react-dom)
npm install @hikmaui/components react react-dom
```

```tsx
import { Button, Input, Modal } from '@hikmaui/components';
```

Or use the CLI to scaffold config and copy components into your project:

```bash
npx @hikmaui/cli init
npx @hikmaui/cli add button input card
```

---

## Usage

### Button

```tsx
import { Button } from '@hikmaui/components';

<Button variant="primary" size="md" onClick={() => console.log('clicked')}>
  Click me
</Button>

// variant: primary | secondary | outline | ghost | link | destructive
// size:    sm | md | lg | icon
// plus: fullWidth, loading, iconStart, iconEnd, href (renders an <a>)
```

### Input

```tsx
import { Input } from '@hikmaui/components';
import { useState } from 'react';

function EmailField() {
  const [email, setEmail] = useState('');
  return (
    <Input
      type="email"
      label="Email"
      placeholder="you@example.com"
      value={email}
      onChange={(event, value) => setEmail(value)} // (event, value)
      required
    />
  );
}
```

### Modal

```tsx
import { Modal, Button } from '@hikmaui/components';
import { useState } from 'react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Confirm">
        <p>Are you sure?</p>
        <Button onClick={() => setOpen(false)}>Confirm</Button>
      </Modal>
    </>
  );
}
```

### Toast (imperative API)

```tsx
import { toast } from '@hikmaui/components';

toast.success('Saved!');
toast.error('Something went wrong');
```

---

## CLI

```bash
npx @hikmaui/cli init [--yes]        # scaffold hikma.config.js + setup
npx @hikmaui/cli add [components...]  # copy components into your project
npx @hikmaui/cli list                 # browse available components
npx @hikmaui/cli diff <component>     # show template differences
npx @hikmaui/cli remove <component>   # remove a component
npx @hikmaui/cli doctor               # validate project setup
```

---

## Development

```bash
pnpm install      # install workspace deps (pnpm 8.15.3, Node >= 18)
pnpm build        # turbo build across all packages
pnpm test         # vitest across packages
pnpm lint         # turbo lint
```

Per-package type-check: `pnpm --filter @hikmaui/components type-check`.

CI (`.github/workflows/ci.yml`) runs install → build → lint → type-check → test on every push to `main` and every PR.

### Publishing

Always publish with **`pnpm publish`** from the package directory — never `npm publish`. pnpm rewrites the internal `workspace:*` dependencies to real versions at pack time; `npm publish` ships them literally and produces an uninstallable package.

---

## Project layout

```
hikmaui/
├── packages/
│   ├── core/        # @hikmaui/core — JIT utilities, cx/cn/cva (zero deps)
│   ├── components/  # @hikmaui/components — 20 React components
│   ├── cli/         # @hikmaui/cli — component installer
│   ├── postcss/     # @hikmaui/postcss — PostCSS plugin
│   ├── vite/        # @hikmaui/vite — Vite plugin
│   └── docs-site/   # Next.js documentation site
├── src/             # legacy byte-ui-neo (Sass + vanilla JS)
└── docs/archive/    # historical planning documents (stale)
```

---

## Status

The `@hikmaui/*` packages are TypeScript, fully typed, and covered by tests
(`pnpm test`). The React components render idiomatic JSX and are being
(re)published with corrected packaging. See
[`OPUS_CODING_BRIEF.md`](./OPUS_CODING_BRIEF.md) for the current engineering plan
and [`CONFIG_GUIDE.md`](./CONFIG_GUIDE.md) for configuration.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

MIT
