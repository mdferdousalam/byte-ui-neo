/**
 * hikma list command
 * List available components from registry
 */

import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import { resolve } from 'path';
import pc from 'picocolors';

interface ComponentFile {
  path: string;
  type: string;
  isMain?: boolean;
  description?: string;
}

interface RegistryComponent {
  name: string;
  description: string;
  category: string;
  dependencies: string[];
  files: ComponentFile[];
  tags?: string[];
  complexity?: number;
  wcagCompliant?: boolean;
  keyboardAccessible?: boolean;
}

interface Category {
  name: string;
  displayName: string;
  description: string;
  componentCount: number;
}

interface Registry {
  version: string;
  components: RegistryComponent[];
  categories: Category[];
  stats: {
    totalComponents: number;
    wcagCompliantCount: number;
    keyboardAccessibleCount: number;
    averageComplexity: number;
  };
}

export async function listCommand(options: {
  category?: string;
  verbose?: boolean;
  search?: string;
  tag?: string;
}) {
  console.log(pc.bold(pc.cyan('📚 HikmaUI Components')));
  console.log();

  // Load registry
  const registry = await loadRegistry();
  if (!registry) {
    console.log(pc.red('✗ Failed to load component registry.'));
    return;
  }

  // Show version and stats
  console.log(pc.dim(`Registry version: v${registry.version}`));
  console.log(
    pc.dim(
      `Total components: ${registry.stats.totalComponents} | ` +
        `WCAG compliant: ${registry.stats.wcagCompliantCount} | ` +
        `Avg complexity: ${registry.stats.averageComplexity.toFixed(1)}/5`
    )
  );
  console.log();

  // Filter components
  let componentsToShow = registry.components;

  // Filter by category
  if (options.category) {
    componentsToShow = componentsToShow.filter(c => c.category === options.category);
  }

  // Filter by tag
  if (options.tag) {
    componentsToShow = componentsToShow.filter(c =>
      c.tags && c.tags.some(tag => tag.toLowerCase().includes(options.tag!.toLowerCase()))
    );
  }

  // Filter by search query (fuzzy match on name and description)
  if (options.search) {
    const query = options.search.toLowerCase();
    componentsToShow = componentsToShow.filter(c =>
      c.name.toLowerCase().includes(query) ||
      c.description.toLowerCase().includes(query)
    );
  }

  if (componentsToShow.length === 0) {
    console.log(pc.yellow(`No components found in category "${options.category}"`));
    console.log();
    console.log(pc.dim('Available categories:'));
    registry.categories.forEach(cat =>
      console.log(pc.dim(`  - ${cat.name} (${cat.componentCount} components)`))
    );
    return;
  }

  // Group by category
  const byCategory = new Map<string, RegistryComponent[]>();
  componentsToShow.forEach(comp => {
    if (!byCategory.has(comp.category)) {
      byCategory.set(comp.category, []);
    }
    byCategory.get(comp.category)!.push(comp);
  });

  // Display components by category
  for (const [categoryName, components] of byCategory) {
    const category = registry.categories.find(c => c.name === categoryName);
    console.log(pc.bold(pc.blue(`${category?.displayName || categoryName}`)));
    console.log(pc.dim(category?.description || ''));
    console.log();

    components.forEach(comp => {
      // Component name and description
      const complexity = '●'.repeat(comp.complexity || 0) + '○'.repeat(5 - (comp.complexity || 0));
      const badges = [];

      if (comp.wcagCompliant) badges.push('♿ WCAG');
      if (comp.keyboardAccessible) badges.push('⌨️  KB');

      console.log(
        `  ${pc.cyan(comp.name.padEnd(15))} ${pc.gray(`[${complexity}]`)} ${badges.join(' ')}`
      );

      if (options.verbose) {
        console.log(pc.dim(`    ${comp.description}`));
        console.log(pc.dim(`    Files: ${comp.files.length} | Deps: ${comp.dependencies.join(', ')}`));
        if (comp.tags && comp.tags.length > 0) {
          console.log(pc.dim(`    Tags: ${comp.tags.join(', ')}`));
        }
      }
    });

    console.log();
  }

  // Legend
  console.log(pc.dim('Legend:'));
  console.log(pc.dim('  ●○○○○ = Complexity (1-5)'));
  console.log(pc.dim('  ♿ WCAG = WCAG 2.1 AA compliant'));
  console.log(pc.dim('  ⌨️  KB = Full keyboard navigation'));
  console.log();

  // Usage instructions
  console.log(pc.bold('Usage:'));
  console.log(pc.dim('  hikma add button card modal    - Add specific components'));
  console.log(pc.dim('  hikma list --category feedback - Filter by category'));
  console.log(pc.dim('  hikma list --verbose           - Show detailed information'));
  console.log();
}

async function loadRegistry(): Promise<Registry | null> {
  try {
    // Build bundles to dist/cli.js (__dirname = dist/), so templates are at
    // ../templates; ../../templates covers a non-bundled layout.
    const candidates = [
      resolve(process.cwd(), 'node_modules/@hikmaui/cli/templates/registry.json'),
      resolve(__dirname, '../templates/registry.json'),
      resolve(__dirname, '../../templates/registry.json'),
    ];
    const registryPath = candidates.find((p) => existsSync(p)) ?? candidates[0];
    const content = await readFile(registryPath, 'utf-8');
    return JSON.parse(content);
  } catch (error) {
    console.error('Failed to load registry:', error);
    return null;
  }
}
