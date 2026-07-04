/**
 * hikma diff command
 * Show differences between installed and registry versions of components
 */

import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import { resolve, join } from 'path';
import pc from 'picocolors';
import { getComponentTracking } from '../utils/tracking';

interface DiffLine {
  type: 'add' | 'remove' | 'context';
  content: string;
  lineNumber?: number;
}

export async function diffCommand(component: string) {
  console.log(pc.bold(pc.cyan(`🔍 Checking diff for "${component}"...`)));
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

  // Find component in registry
  const registryComponent = registry.components.find((c: any) => c.name === component);
  if (!registryComponent) {
    console.log(pc.red(`✗ Component "${component}" not found in registry.`));
    console.log();
    console.log(pc.dim('Available components:'));
    registry.components.slice(0, 5).forEach((c: any) => console.log(pc.dim(`  - ${c.name}`)));
    console.log(pc.dim(`  ... and ${registry.components.length - 5} more`));
    console.log();
    console.log(pc.dim('Run `hikma list` to see all components'));
    return;
  }

  // Check if component is installed
  const tracking = await getComponentTracking(component);
  if (!tracking) {
    console.log(pc.yellow(`⚠ Component "${component}" is not installed.`));
    console.log();
    console.log(pc.dim(`Install it with: hikma add ${component}`));
    return;
  }

  // Compare versions
  const installedVersion = tracking.version;
  const registryVersion = '0.8.0'; // TODO: Get from registry

  console.log(pc.dim(`Installed version: ${installedVersion}`));
  console.log(pc.dim(`Registry version:  ${registryVersion}`));
  console.log();

  if (installedVersion === registryVersion) {
    console.log(pc.green(`✓ Component "${component}" is up to date!`));
    return;
  }

  // Get component directory
  const componentDir = join(
    resolve(process.cwd(), config.componentsDir),
    'ui',
    component
  );

  if (!existsSync(componentDir)) {
    console.log(pc.red(`✗ Component directory not found: ${componentDir}`));
    return;
  }

  // Compare files
  let totalChanges = 0;
  let totalAdditions = 0;
  let totalDeletions = 0;

  for (const file of registryComponent.files) {
    const filename = file.path.split('/').pop();
    const installedPath = join(componentDir, filename);
    const registryPath = await getRegistryFilePath(file.path);

    if (!existsSync(installedPath)) {
      console.log(pc.yellow(`⚠ File not found: ${filename}`));
      continue;
    }

    if (!existsSync(registryPath)) {
      console.log(pc.yellow(`⚠ Registry file not found: ${filename}`));
      continue;
    }

    // Read both versions
    const installedContent = await readFile(installedPath, 'utf-8');
    const registryContent = await readFile(registryPath, 'utf-8');

    // Simple line-by-line diff
    const diff = simpleDiff(installedContent, registryContent);

    if (diff.length > 0) {
      totalChanges++;
      console.log(pc.bold(`📄 ${filename}`));
      console.log();

      // Show diff
      diff.forEach(line => {
        if (line.type === 'add') {
          console.log(pc.green(`+ ${line.content}`));
          totalAdditions++;
        } else if (line.type === 'remove') {
          console.log(pc.red(`- ${line.content}`));
          totalDeletions++;
        }
      });

      console.log();
    }
  }

  // Summary
  if (totalChanges === 0) {
    console.log(pc.green('✓ No differences found!'));
  } else {
    console.log(pc.bold('Summary:'));
    console.log(
      pc.dim(
        `  ${totalChanges} file(s) changed, ${totalAdditions} insertion(s), ${totalDeletions} deletion(s)`
      )
    );
    console.log();
    console.log(pc.dim(`To update: hikma add ${component} --overwrite`));
  }

  console.log();
}

/**
 * Simple line-by-line diff
 */
function simpleDiff(oldContent: string, newContent: string): DiffLine[] {
  const oldLines = oldContent.split('\n');
  const newLines = newContent.split('\n');

  const diff: DiffLine[] = [];

  // Simple algorithm: find lines that are different
  const maxLength = Math.max(oldLines.length, newLines.length);

  for (let i = 0; i < maxLength; i++) {
    const oldLine = oldLines[i];
    const newLine = newLines[i];

    if (oldLine !== newLine) {
      if (oldLine !== undefined) {
        diff.push({ type: 'remove', content: oldLine });
      }
      if (newLine !== undefined) {
        diff.push({ type: 'add', content: newLine });
      }
    }
  }

  return diff;
}

/**
 * Get the path to a registry file
 */
async function getRegistryFilePath(registryPath: string): Promise<string> {
  // Registry path format: "components/Button/Button.ts".
  // Build bundles to dist/cli.js (__dirname = dist/), so templates are at
  // ../templates; ../../templates covers a non-bundled layout.
  const candidates = [
    resolve(__dirname, '../templates'),
    resolve(__dirname, '../../templates'),
    resolve(process.cwd(), 'node_modules/@hikmaui/cli/templates'),
  ];
  const templatesDir =
    candidates.find((d) => existsSync(join(d, registryPath))) ?? candidates[0];
  return join(templatesDir, registryPath);
}

/**
 * Load CLI config
 */
async function loadCliConfig(): Promise<any> {
  try {
    const configPath = resolve(process.cwd(), 'hikma.json');
    const content = await readFile(configPath, 'utf-8');
    return JSON.parse(content);
  } catch {
    return null;
  }
}

/**
 * Load registry
 */
async function loadRegistry(): Promise<any> {
  try {
    const candidates = [
      resolve(process.cwd(), 'node_modules/@hikmaui/cli/templates/registry.json'),
      resolve(__dirname, '../templates/registry.json'),
      resolve(__dirname, '../../templates/registry.json'),
    ];
    const registryPath = candidates.find((p) => existsSync(p)) ?? candidates[0];

    const content = await readFile(registryPath, 'utf-8');
    return JSON.parse(content);
  } catch {
    return null;
  }
}
