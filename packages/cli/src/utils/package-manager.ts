/**
 * Package manager detection and dependency installation utilities
 */

import { existsSync } from 'fs';
import { resolve } from 'path';
import { execSync } from 'child_process';
import ora from 'ora';
import pc from 'picocolors';

export type PackageManager = 'pnpm' | 'npm' | 'yarn' | 'bun';

/**
 * Detect which package manager is being used in the project
 */
export function detectPackageManager(): PackageManager {
  const cwd = process.cwd();

  // Check for lock files in order of preference
  if (existsSync(resolve(cwd, 'pnpm-lock.yaml'))) {
    return 'pnpm';
  }

  if (existsSync(resolve(cwd, 'bun.lockb'))) {
    return 'bun';
  }

  if (existsSync(resolve(cwd, 'yarn.lock'))) {
    return 'yarn';
  }

  if (existsSync(resolve(cwd, 'package-lock.json'))) {
    return 'npm';
  }

  // Default to npm if no lock file found
  return 'npm';
}

/**
 * Get the install command for a package manager
 */
export function getInstallCommand(
  packageManager: PackageManager,
  packages: string[]
): string {
  const pkgList = packages.join(' ');

  switch (packageManager) {
    case 'pnpm':
      return `pnpm add ${pkgList}`;
    case 'bun':
      return `bun add ${pkgList}`;
    case 'yarn':
      return `yarn add ${pkgList}`;
    case 'npm':
    default:
      return `npm install ${pkgList}`;
  }
}

/**
 * Install dependencies using the detected package manager
 */
export async function installDependencies(
  dependencies: string[],
  options: {
    skipInstall?: boolean;
    retries?: number;
  } = {}
): Promise<boolean> {
  if (options.skipInstall || dependencies.length === 0) {
    return true;
  }

  const packageManager = detectPackageManager();
  const command = getInstallCommand(packageManager, dependencies);
  const retries = options.retries || 3;

  const spinner = ora({
    text: `Installing dependencies with ${packageManager}...`,
    color: 'cyan',
  }).start();

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      // Run installation command
      execSync(command, {
        cwd: process.cwd(),
        stdio: 'pipe', // Suppress output
        encoding: 'utf-8',
      });

      spinner.succeed(
        `Installed ${dependencies.join(', ')} ${pc.dim(`(via ${packageManager})`)}`
      );
      return true;
    } catch (error) {
      if (attempt < retries) {
        spinner.text = `Installation failed, retrying (${attempt}/${retries})...`;
        // Wait before retrying (exponential backoff)
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
      } else {
        spinner.fail(
          `Failed to install dependencies after ${retries} attempts`
        );
        console.error(pc.red('Error:'), error instanceof Error ? error.message : 'Unknown error');
        console.log();
        console.log(pc.yellow('Please install manually:'));
        console.log(pc.dim(`  ${command}`));
        console.log();
        return false;
      }
    }
  }

  return false;
}

/**
 * Check if a package is installed in the project
 */
export function isPackageInstalled(packageName: string): boolean {
  try {
    const packageJsonPath = resolve(process.cwd(), 'package.json');
    if (!existsSync(packageJsonPath)) {
      return false;
    }

    const packageJson = require(packageJsonPath);
    const allDeps = {
      ...packageJson.dependencies,
      ...packageJson.devDependencies,
    };

    return !!allDeps[packageName];
  } catch {
    return false;
  }
}
