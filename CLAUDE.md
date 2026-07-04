# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**HikmaUI** is a modern, zero-dependency UI component library and CSS framework that combines:
- **Utility-first CSS** (like Tailwind CSS) with JIT compilation
- **Premium component library** (like shadcn/ui) with copy-paste approach
- **Framework-agnostic architecture**: TypeScript core + React adapters (Vue/Svelte planned)

**Current Status** (see `OPUS_CODING_BRIEF.md` for the authoritative plan):
- 20/20 React components, rewritten to render idiomatic JSX; covered by tests (`pnpm test`) ✓
- Packages: `@hikmaui/components@0.9.0`, `@hikmaui/core@0.3.1`, `@hikmaui/cli@0.4.1`, `@hikmaui/postcss@0.2.1`, `@hikmaui/vite@0.2.1` ✓
- Zero runtime dependencies (peers: `react`, `react-dom`) ✓
- WCAG 2.1 AA-minded ✓
- CI: `.github/workflows/ci.yml` (build/lint/type-check/test) ✓

## Build & Development Commands

### Root Level (Monorepo)
```bash
# Development (all workspaces)
pnpm dev

# Build all packages
pnpm build

# Run tests across all packages
pnpm test

# Lint all packages
pnpm lint

# Clean all build artifacts and node_modules
pnpm clean
```

### Development Server (Legacy SCSS-based)
```bash
# Start webpack dev server on port 9000
npm run dev

# Or use auto-restart wrapper
./start-dev.sh
# Or: node dev-server.js
```

### Package Management
This is a **pnpm workspace** monorepo with Turborepo for build orchestration.

**Workspaces** (defined in `pnpm-workspace.yaml`):
- `packages/*` - Core packages (`core`, `components`, `cli`, `postcss`, `vite`, `docs-site`)
- `examples/*` - Example applications (`demo`)

Both the modern `packages/*` monorepo and the legacy Sass system in `src/` are present and build (`pnpm build`).

## Architecture

### Two-Phase Architecture (Transitioning)

#### Current Legacy System (src/)
SCSS-based component framework with Webpack build system:
- **Entry**: `src/main.scss` - Main SCSS entry point
- **Components**: `src/components/` - SCSS component definitions (Button, Card, Modal, etc.)
- **Utilities**: `src/utilities/` - Atomic utility classes (spacing, display, typography, etc.)
- **Core**: `src/core/` - Base variables, mixins, design tokens
- **Theme**: `src/theme/` - Theming and dark mode support
- **JS**: `src/js/` - Vanilla JS component behaviors

Build output: `dist/byte-ui-neo.min.css` and `dist/byte-ui-neo.min.js`

#### Modern System (packages/)
Previously had TypeScript/React-based packages:
- `@hikmaui/core` - JIT compiler, zero-dependency utilities (cx, merge, cva)
- `@hikmaui/components` - React component library (20 components)
- `@hikmaui/cli` - CLI tool for component installation
- `@hikmaui/postcss` - PostCSS plugin integration
- `@hikmaui/vite` - Vite plugin
- `@hikmaui/docs-site` - Next.js 14 documentation site (Phase 3, partial)

### Configuration System

**hikma.config.js** - Main configuration file (similar to tailwind.config.js):
- `content`: Glob patterns for JIT compiler to scan
- `darkMode`: Dark mode strategy ('class' | 'media' | false)
- `theme`: Customizable design tokens
  - `screens`: Responsive breakpoints (xs, sm, md, lg, xl, 2xl, 3xl)
  - `colors`: Brand colors, semantic colors, neutral scale
  - `spacing`: Spacing scale (0.25rem base unit)
  - `typography`: Font sizes, weights, families
  - `borderRadius`: Border radius scale
  - `boxShadow`: Shadow presets
  - `transitions`: Animation timing

**webpack.config.js** - Build configuration:
- Entry points: SCSS main and JS bundle
- PurgeCSS integration for production (unused CSS removal)
- CSS minification with CssMinimizerPlugin
- Babel transpilation for browser compatibility
- Dev server on port 9000

**turbo.json** - Turborepo pipeline configuration:
- Build pipeline with dependency ordering
- Test pipeline with coverage outputs
- Dev mode (persistent, no cache)
- Lint and clean tasks

### Component Philosophy

**Zero Dependencies**: All accessibility, animations, theming built in-house for smallest bundle size.

**Copy-Paste Approach**: Components are designed to be copied into user's codebase (like shadcn/ui), giving full ownership and customization.

**CVA-based Variants**: Type-safe variant system using Class Variance Authority pattern (custom implementation in @hikmaui/core).

**Accessibility First**: WCAG 2.1 AA compliance with custom hooks:
- `useFocusTrap` - Trap focus within modals/dialogs
- `useKeyboardNav` - Keyboard navigation for dropdowns/menus
- `useAriaAnnounce` - Screen reader announcements
- `useClickOutside` - Detect clicks outside elements

## Component Library (20 Components)

### Foundation (8 components)
- Button - 5 variants, 5 sizes, all states
- Input - Text/email/password/number with validation
- Card - Content containers with headers/footers
- Badge - Labels and status indicators
- Checkbox - Form checkboxes with indeterminate state
- Radio - Radio button groups
- Switch - Toggle switches
- Select - Dropdown selections

### Overlay (2 components)
- Modal - Dialogs with portal rendering
- Tooltip - Contextual help with smart positioning

### Feedback (4 components)
- Alert - Informational messages with actions
- Toast - Notifications with auto-dismiss
- Progress - Linear and circular progress indicators
- Skeleton - Loading placeholders with animations

### Navigation (6 components)
- Tabs - Tabbed interfaces with animated indicator
- Accordion - Collapsible content panels
- Breadcrumb - Navigation trails with truncation
- Pagination - Page navigation with smart ellipsis
- DropdownMenu - Context menus with keyboard navigation
- Avatar - User profile images with fallbacks (also in Data Display)

## CLI Commands (hikma CLI)

```bash
# Initialize HikmaUI in a project
hikma init [--yes]

# Add components (interactive or specific)
hikma add                    # Interactive checkbox selection
hikma add button card input  # Add specific components
hikma add --all             # Add all 20 components

# List available components
hikma list                        # All components
hikma list --search input         # Search by name
hikma list --category foundation  # Filter by category
hikma list --tag forms           # Filter by tag

# Show version differences
hikma diff button

# Remove components
hikma remove button [--force]

# Validate project setup
hikma doctor  # 8 health checks
```

**CLI Features**:
- Auto-installs dependencies
- Detects package manager (pnpm/npm/yarn/bun)
- Progress indicators
- Typo suggestions
- Version tracking

## Documentation Site (Phase 3, In Progress)

Located in `packages/docs-site/` (present; builds via `pnpm --filter @hikmaui/docs-site build`)

**Tech Stack**: Next.js 14, App Router, TypeScript, Tailwind CSS, next-themes

**Structure**:
- `/` - Enhanced landing page with features grid
- `/components` - Component documentation (5/20 done: Button, Input, Card, Modal, Select)
- `/docs` - Documentation pages (installation, getting-started, migration, cli)
- `/playground` - Interactive playground (planned)

**Current Progress**: Day 3/7 Complete (43%)

**Key Files**:
- `app/layout.tsx` - Root layout with theme provider
- `components/site/Navigation.tsx` - Sticky navbar with mobile menu
- `components/site/Sidebar.tsx` - Collapsible component navigation
- `components/docs/CodeBlock.tsx` - Syntax highlighting with copy button
- `components/docs/ComponentPreview.tsx` - Tabbed preview/code container
- `lib/components.ts` - Component metadata system

**Development**:
```bash
cd packages/docs-site
pnpm dev    # Start on port 3001
pnpm build  # Production build
pnpm start  # Serve production build
```

## Important Patterns & Conventions

### Utility Class Generation
The legacy system uses SCSS with atomic utilities. The new system (when active) uses JIT compilation:
- Classes extracted from content files using regex
- On-demand generation with caching
- Variant support: `hover:`, `focus:`, `dark:`, responsive (`sm:`, `md:`, etc.)

### Theming System
CSS variables for theming with dark mode support:
- Colors defined in `hikma.config.js`
- CSS custom properties generated at build time
- Dark mode via `darkMode: 'class'` (`.dark` class on root element)

### Component Structure (React components)
```
Component/
├── Component.tsx        # Component implementation (renders JSX) + exported props type
├── Component.test.tsx   # Vitest + Testing Library tests
└── index.ts             # Public exports (component + types + default)
```
Shared cva variant definitions live in `src/core/component-variants.ts`; shared
accessibility hooks/constants in `src/lib/accessibility.ts` and `src/core/accessibility.ts`.
(Components no longer use the old imperative `Component.core.ts` DOM classes — those were removed.)

Each component exports:
- Main component function
- TypeScript types/interfaces
- Variant configurations (using CVA pattern)

### Testing Strategy
Tests should be placed in `__tests__/` directories within each package.
Uses Vitest for unit testing (see `vitest.config.js`).

## Key Documentation Files

- **ROADMAP.md** - Strategic roadmap with phases and milestones
- **DOCS_SITE_TODO.md** - Detailed documentation site remaining tasks
- **PROGRESS_REPORT.md** - Development progress and completed work
- **COMPETITIVE-ANALYSIS.md** - Comparison with Tailwind/shadcn/Material UI
- **CONFIG_GUIDE.md** - Configuration system guide
- **README.md** - Main project README with quick start
- **CONTRIBUTING.md** - Contribution guidelines

## Common Development Workflows

### Adding a New Component (Legacy SCSS)
1. Create component SCSS in `src/components/_component-name.scss`
2. Import in `src/main.scss`
3. Add JS behavior in `src/js/` if needed
4. Test in `index.html`
5. Build: `npm run dev` or `pnpm build`

### Adding a New Utility Class (Legacy SCSS)
1. Add to appropriate file in `src/utilities/`
2. Use design tokens from `src/core/_variables.scss`
3. Follow naming convention (e.g., `m-4`, `p-2`, `text-center`)
4. Test responsiveness if applicable

### Working with Configuration
1. Edit `hikma.config.js` for theme changes
2. Changes are picked up by JIT compiler (in new system)
3. Restart dev server for legacy SCSS system

### Testing the Documentation Site
`pnpm --filter @hikmaui/docs-site build` (Next.js 14). Historical planning notes
are archived under `docs/archive/` (stale — do not treat as current status).

## Version Information

- **@hikmaui/components**: 0.9.0
- **@hikmaui/core**: 0.3.1
- **@hikmaui/cli**: 0.4.1
- **@hikmaui/postcss / @hikmaui/vite**: 0.2.1
- **Node**: >=18.0.0
- **Package Manager**: pnpm@8.15.3

## Project State Notes

Both systems are present and build: the modern `packages/*` monorepo (pnpm +
turbo) and the legacy Sass framework in `src/`.

When working on this codebase:
- **`OPUS_CODING_BRIEF.md` is the authoritative plan and status** — it supersedes
  the ~25 planning docs now archived under `docs/archive/` (which are stale and
  contradictory; do not treat them as current).
- New work targets the modern `@hikmaui/*` packages; treat legacy `src/` as
  maintenance-only.
- Always publish with `pnpm publish` (never `npm publish`) — see the README's
  Publishing note.
