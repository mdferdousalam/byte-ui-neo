/**
 * hikma add command
 * Add components to project
 */

import { readFile, writeFile, mkdir, copyFile } from 'fs/promises';
import { existsSync } from 'fs';
import { resolve, dirname, join } from 'path';
import pc from 'picocolors';
import ora from 'ora';
import prompts from 'prompts';
import { installDependencies } from '../utils/package-manager';
import { updateComponentVersion, getComponentVersion } from '../utils/tracking';

interface CliConfig {
  framework: string;
  styling: string;
  features: string[];
  componentsDir: string;
}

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

interface Registry {
  version: string;
  components: RegistryComponent[];
  categories: Array<{
    name: string;
    displayName: string;
    description: string;
    componentCount: number;
  }>;
  stats: {
    totalComponents: number;
    wcagCompliantCount: number;
    keyboardAccessibleCount: number;
    averageComplexity: number;
  };
}

export async function addCommand(
  components: string[],
  options: { all?: boolean; overwrite?: boolean; skipInstall?: boolean; force?: boolean }
) {
  console.log(pc.bold(pc.cyan('📦 Adding components...')));
  console.log();

  // Load CLI config
  const config = await loadCliConfig();
  if (!config) {
    console.log(pc.red('✗ HikmaUI not initialized. Run `hikma init` first.'));
    return;
  }

  // Load registry
  const registry = await loadRegistry();
  if (!registry) {
    console.log(pc.red('✗ Failed to load component registry.'));
    return;
  }

  // Get components to add
  const componentsToAdd = options.all
    ? registry.components.map(c => c.name)
    : components;

  if (componentsToAdd.length === 0) {
    console.log(pc.yellow('No components specified.'));
    console.log(pc.dim('Usage: hikma add button card modal'));
    console.log(pc.dim('   or: hikma add --all'));
    return;
  }

  const spinner = ora('Installing components...').start();

  try {
    const results = {
      added: [] as string[],
      skipped: [] as string[],
      failed: [] as string[],
    };

    for (const componentName of componentsToAdd) {
      const component = registry.components.find(c => c.name === componentName);

      if (!component) {
        results.failed.push(componentName);
        spinner.text = pc.yellow(`Component "${componentName}" not found in registry`);
        continue;
      }

      try {
        const wasAdded = await addComponent(component, config, {
          overwrite: options.overwrite,
          force: options.force,
        });
        if (wasAdded) {
          results.added.push(componentName);
        } else {
          results.skipped.push(componentName);
        }
      } catch (error) {
        results.failed.push(componentName);
        console.error(pc.red(`Failed to add ${componentName}: ${error}`));
      }
    }

    spinner.stop();
    console.log();

    // Display results
    if (results.added.length > 0) {
      console.log(pc.green(`✓ Added ${results.added.length} component(s):`));
      results.added.forEach(name => {
        const comp = registry.components.find(c => c.name === name);
        const complexity = '●'.repeat(comp?.complexity || 0) + '○'.repeat(5 - (comp?.complexity || 0));
        console.log(pc.dim(`  - ${name} ${pc.gray(`[${complexity}]`)} ${comp?.wcagCompliant ? '♿' : ''}`));
      });
      console.log();
    }

    if (results.skipped.length > 0) {
      console.log(pc.yellow(`⊘ Skipped ${results.skipped.length} component(s) (already exists):`));
      results.skipped.forEach(name => console.log(pc.dim(`  - ${name}`)));
      console.log(pc.dim('  Use --overwrite to replace existing components'));
      console.log();
    }

    if (results.failed.length > 0) {
      console.log(pc.red(`✗ Failed to add ${results.failed.length} component(s):`));
      results.failed.forEach(name => console.log(pc.dim(`  - ${name}`)));
      console.log();
    }

    // Auto-install dependencies
    if (results.added.length > 0) {
      const allDeps = new Set<string>();
      results.added.forEach(name => {
        const comp = registry.components.find(c => c.name === name);
        comp?.dependencies.forEach(dep => allDeps.add(dep));
      });

      if (allDeps.size > 0 && !options.skipInstall) {
        console.log();
        const installed = await installDependencies(Array.from(allDeps), {
          skipInstall: options.skipInstall,
        });

        if (!installed) {
          // Installation failed, show manual steps
          console.log(pc.bold('Next steps:'));
          console.log(pc.dim('  Import and use your components!'));
          console.log();
        } else {
          // Success! Components ready to use
          console.log();
          console.log(pc.green('✨ Components ready to use!'));
          console.log(pc.dim('  Import them in your project:'));
          results.added.forEach(name => {
            const comp = registry.components.find(c => c.name === name);
            const componentName = name.charAt(0).toUpperCase() + name.slice(1);
            console.log(pc.dim(`  import { ${componentName} } from '@/components/ui/${name}';`));
          });
          console.log();
        }
      } else if (options.skipInstall && allDeps.size > 0) {
        console.log();
        console.log(pc.bold('Next steps:'));
        console.log(pc.dim(`  1. Install dependencies: pnpm add ${Array.from(allDeps).join(' ')}`));
        console.log(pc.dim('  2. Import and use your components!'));
        console.log();
      } else {
        console.log();
        console.log(pc.green('✨ Components ready to use!'));
        console.log();
      }
    }
  } catch (error) {
    spinner.fail('Failed to add components');
    console.error(pc.red(error instanceof Error ? error.message : 'Unknown error'));
    process.exit(1);
  }
}

async function loadCliConfig(): Promise<CliConfig | null> {
  try {
    const configPath = resolve(process.cwd(), 'hikma.json');
    const content = await readFile(configPath, 'utf-8');
    return JSON.parse(content);
  } catch {
    return null;
  }
}

async function loadRegistry(): Promise<Registry | null> {
  try {
    // Try to load from installed package first
    const packagePath = resolve(process.cwd(), 'node_modules/@hikmaui/cli/templates/registry.json');

    // Fallback to CLI package directory for development
    const cliPath = resolve(__dirname, '../../templates/registry.json');

    const registryPath = existsSync(packagePath) ? packagePath : cliPath;
    const content = await readFile(registryPath, 'utf-8');
    return JSON.parse(content);
  } catch (error) {
    console.error('Failed to load registry:', error);
    return null;
  }
}

async function addComponent(
  component: RegistryComponent,
  config: CliConfig,
  options: { overwrite?: boolean; force?: boolean }
): Promise<boolean> {
  const targetDir = resolve(process.cwd(), config.componentsDir);
  const componentDir = join(targetDir, 'ui', component.name);
  const registryVersion = '0.8.0'; // TODO: Get from registry

  // Check if component already exists
  if (existsSync(componentDir)) {
    const installedVersion = await getComponentVersion(component.name);

    if (installedVersion === registryVersion && !options.force) {
      // Same version, skip
      return false;
    }

    if (installedVersion && installedVersion !== registryVersion && !options.overwrite && !options.force) {
      // Different version, prompt for update
      console.log();
      console.log(pc.yellow(`⚠ Component "${component.name}" already exists`));
      console.log(pc.dim(`  Installed: v${installedVersion}`));
      console.log(pc.dim(`  Registry:  v${registryVersion}`));
      console.log();

      const { confirm } = await prompts({
        type: 'confirm',
        name: 'confirm',
        message: `Update "${component.name}" from v${installedVersion} to v${registryVersion}?`,
        initial: false,
      });

      if (!confirm) {
        return false;
      }
    } else if (!options.overwrite && !options.force) {
      // Exists but no tracking, skip
      return false;
    }
  }

  // Create directory
  await mkdir(componentDir, { recursive: true });

  // Copy component files
  const copiedFiles: string[] = [];
  for (const file of component.files) {
    await copyComponentFile(file, componentDir, config.framework);
    const filename = file.path.split('/').pop() || '';
    copiedFiles.push(join(componentDir, filename));
  }

  // Update tracking
  await updateComponentVersion(component.name, registryVersion, copiedFiles);

  return true;
}

async function copyComponentFile(
  file: ComponentFile,
  targetDir: string,
  framework: string
): Promise<void> {
  // Determine source path (from bundled templates)
  // This works both in development and when published to npm
  const templatesDir = resolve(__dirname, '../../templates/components');

  // Fallback locations for different installation scenarios
  const possibleDirs = [
    templatesDir, // Normal: dist/commands/add.js → ../../templates/components
    resolve(__dirname, '../../../templates/components'), // Alt structure
    resolve(process.cwd(), 'node_modules/@hikmaui/cli/templates/components'), // Installed globally
  ];

  let componentsSourceDir = templatesDir;
  for (const dir of possibleDirs) {
    if (existsSync(dir)) {
      componentsSourceDir = dir;
      break;
    }
  }

  const sourcePath = join(componentsSourceDir, file.path);

  // Determine target filename
  const filename = file.path.split('/').pop() || '';
  const targetPath = join(targetDir, filename);

  // Check if source file exists
  if (!existsSync(sourcePath)) {
    throw new Error(`Source file not found: ${sourcePath}\nSearched in: ${componentsSourceDir}`);
  }

  // Copy file
  await copyFile(sourcePath, targetPath);

  // If it's not React and framework is different, could transform here
  // For now, we just copy as-is since we have framework-agnostic core
}
