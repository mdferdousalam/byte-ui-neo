export interface ComponentMeta {
  name: string
  slug: string
  category: 'foundation' | 'overlay' | 'feedback' | 'navigation' | 'data-display'
  description: string
  complexity: 'simple' | 'medium' | 'advanced'
  accessibility: string
  version: string
  examples: number
}

export const components: ComponentMeta[] = [
  // Foundation (8)
  {
    name: 'Button',
    slug: 'button',
    category: 'foundation',
    description: '6 variants, 5 sizes, loading states, icon support',
    complexity: 'simple',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 8,
  },
  {
    name: 'Input',
    slug: 'input',
    category: 'foundation',
    description: 'Text, email, password, number with validation states',
    complexity: 'simple',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 6,
  },
  {
    name: 'Card',
    slug: 'card',
    category: 'foundation',
    description: '5 variants with header, body, footer slots',
    complexity: 'simple',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 5,
  },
  {
    name: 'Badge',
    slug: 'badge',
    category: 'foundation',
    description: '8 color variants, 3 sizes, removable option',
    complexity: 'simple',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 6,
  },
  {
    name: 'Checkbox',
    slug: 'checkbox',
    category: 'foundation',
    description: 'Styled checkbox with indeterminate state',
    complexity: 'simple',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 4,
  },
  {
    name: 'Radio',
    slug: 'radio',
    category: 'foundation',
    description: 'Radio groups with horizontal/vertical layouts',
    complexity: 'simple',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 4,
  },
  {
    name: 'Switch',
    slug: 'switch',
    category: 'foundation',
    description: 'Toggle switch with labels and descriptions',
    complexity: 'simple',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 4,
  },
  {
    name: 'Select',
    slug: 'select',
    category: 'foundation',
    description: 'Custom dropdown with keyboard navigation',
    complexity: 'medium',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 5,
  },

  // Overlay (2)
  {
    name: 'Modal',
    slug: 'modal',
    category: 'overlay',
    description: '5 sizes, scrollable, focus trap, portal rendering',
    complexity: 'medium',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 6,
  },
  {
    name: 'Tooltip',
    slug: 'tooltip',
    category: 'overlay',
    description: '12 positions, arrow, delay options, keyboard accessible',
    complexity: 'medium',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 5,
  },

  // Feedback (4)
  {
    name: 'Alert',
    slug: 'alert',
    category: 'feedback',
    description: '4 types (info/success/warning/error), dismissible',
    complexity: 'simple',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 5,
  },
  {
    name: 'Toast',
    slug: 'toast',
    category: 'feedback',
    description: 'Queue management, 6 positions, auto-dismiss, promise API',
    complexity: 'advanced',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 7,
  },
  {
    name: 'Progress',
    slug: 'progress',
    category: 'feedback',
    description: 'Linear and circular progress indicators',
    complexity: 'simple',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 4,
  },
  {
    name: 'Skeleton',
    slug: 'skeleton',
    category: 'feedback',
    description: 'Loading placeholders with animations',
    complexity: 'simple',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 3,
  },

  // Navigation (5)
  {
    name: 'Tabs',
    slug: 'tabs',
    category: 'navigation',
    description: 'Horizontal/vertical, controlled/uncontrolled, animated indicator',
    complexity: 'medium',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 5,
  },
  {
    name: 'Accordion',
    slug: 'accordion',
    category: 'navigation',
    description: 'Single/multiple expand, animated collapse',
    complexity: 'medium',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 4,
  },
  {
    name: 'Breadcrumb',
    slug: 'breadcrumb',
    category: 'navigation',
    description: 'Custom separators, truncation, icons',
    complexity: 'simple',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 3,
  },
  {
    name: 'Pagination',
    slug: 'pagination',
    category: 'navigation',
    description: 'Simple/advanced, jump to page, page size selector',
    complexity: 'medium',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 4,
  },
  {
    name: 'DropdownMenu',
    slug: 'dropdown-menu',
    category: 'navigation',
    description: 'Nested submenus, keyboard nav, icons/shortcuts',
    complexity: 'advanced',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 6,
  },

  // Data Display (1)
  {
    name: 'Avatar',
    slug: 'avatar',
    category: 'data-display',
    description: '6 sizes, initials fallback, group stacking, status indicator',
    complexity: 'simple',
    accessibility: 'WCAG AA',
    version: '0.8.0',
    examples: 5,
  },
]

export const categories = {
  foundation: {
    name: 'Foundation',
    description: 'Essential building blocks for your application',
    count: components.filter((c) => c.category === 'foundation').length,
  },
  overlay: {
    name: 'Overlay',
    description: 'Dialogs, modals, and tooltips',
    count: components.filter((c) => c.category === 'overlay').length,
  },
  feedback: {
    name: 'Feedback',
    description: 'Alerts, notifications, and loading states',
    count: components.filter((c) => c.category === 'feedback').length,
  },
  navigation: {
    name: 'Navigation',
    description: 'Tabs, menus, and breadcrumbs',
    count: components.filter((c) => c.category === 'navigation').length,
  },
  'data-display': {
    name: 'Data Display',
    description: 'Avatars and data presentation',
    count: components.filter((c) => c.category === 'data-display').length,
  },
}

export function getComponentBySlug(slug: string): ComponentMeta | undefined {
  return components.find((c) => c.slug === slug)
}

export function getComponentsByCategory(category: ComponentMeta['category']): ComponentMeta[] {
  return components.filter((c) => c.category === category)
}
