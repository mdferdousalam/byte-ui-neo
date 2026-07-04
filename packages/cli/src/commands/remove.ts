/**
 * hikma remove command
 * Remove components from project
 */

import { readFile, unlink, rmdir } from 'fs/promises';
import { existsSync, readdirSync } from 'fs';
import { resolve, join } from 'path';
import pc from 'picocolors';
import prompts from 'prompts';
import ora from 'ora';
import { getComponentTracking, removeComponentTracking } from '../utils/tracking';

export async function removeCommand(
  component: string,
  options: { force?: boolean }
) {
  console.log(pc.bold(pc.cyan(`🗑️  Removing "${component}"...`)));
  console.log();

  // Load CLI config
  const config = await loadCliConfig();
  if (!config) {
    console.log(pc.red('✗ HikmaUI not initialized. Run `hikma init` first.'));
    return;
  }

  // Check if component is installed
  const tracking = await getComponentTracking(component);
  if (!tracking) {
    console.log(pc.yellow(`⚠ Component "${component}" is not installed.`));
    console.log();
    console.log(pc.dim('Run `hikma list` to see available components'));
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

  // List files to be deleted
  const files = tracking.files || [];
  console.log(pc.dim('Files to be deleted:'));
  files.forEach(file => {
    console.log(pc.dim(`  - ${file}`));
  });
  console.log();

  // Confirm deletion unless --force
  if (!options.force) {
    const { confirm } = await prompts({
      type: 'confirm',
      name: 'confirm',
      message: `Remove "${component}"? This will delete ${files.length} file(s)`,
      initial: false,
    });

    if (!confirm) {
      console.log(pc.yellow('Removal cancelled.'));
      return;
    }
  }

  const spinner = ora('Removing component...').start();

  try {
    // Delete files
    for (const file of files) {
      if (existsSync(file)) {
        await unlink(file);
      }
    }

    // Try to remove directory if empty
    try {
      const remainingFiles = readdirSync(componentDir);
      if (remainingFiles.length === 0) {
        await rmdir(componentDir);
      }
    } catch {
      // Directory not empty or doesn't exist, that's okay
    }

    // Remove from tracking
    await removeComponentTracking(component);

    spinner.succeed(`Removed "${component}"`);
    console.log();
    console.log(pc.green('✓ Component removed successfully!'));
  } catch (error) {
    spinner.fail('Failed to remove component');
    console.error(pc.red(error instanceof Error ? error.message : 'Unknown error'));
    process.exit(1);
  }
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
