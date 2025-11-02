/**
 * hikma doctor command
 * Validate project setup and dependencies
 */

import { readFile, access } from 'fs/promises';
import { existsSync } from 'fs';
import { resolve } from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';
import pc from 'picocolors';
import ora from 'ora';

const execAsync = promisify(exec);

interface CheckResult {
  name: string;
  status: 'pass' | 'warn' | 'fail';
  message: string;
  details?: string;
}

export async function doctorCommand() {
  console.log(pc.bold(pc.cyan('🔍 HikmaUI Doctor - Project Health Check')));
  console.log();

  const spinner = ora('Running diagnostics...').start();
  const results: CheckResult[] = [];

  // Check 1: hikma.json exists
  results.push(await checkHikmaConfig());

  // Check 2: hikma.config.js exists
  results.push(await checkHikmaConfigJS());

  // Check 3: Components directory exists
  results.push(await checkComponentsDirectory());

  // Check 4: @hikmaui/core dependency
  results.push(await checkCoreDependency());

  // Check 5: React version (if using React)
  results.push(await checkReactVersion());

  // Check 6: TypeScript configuration
  results.push(await checkTypeScriptConfig());

  // Check 7: Package manager
  results.push(await checkPackageManager());

  // Check 8: Node version
  results.push(await checkNodeVersion());

  spinner.stop();
  console.log();

  // Display results
  const passed = results.filter(r => r.status === 'pass').length;
  const warnings = results.filter(r => r.status === 'warn').length;
  const failed = results.filter(r => r.status === 'fail').length;

  results.forEach(result => {
    const icon =
      result.status === 'pass' ? pc.green('✓') : result.status === 'warn' ? pc.yellow('⚠') : pc.red('✗');
    console.log(`${icon} ${result.name}`);
    console.log(pc.dim(`  ${result.message}`));
    if (result.details) {
      console.log(pc.dim(`  ${result.details}`));
    }
    console.log();
  });

  // Summary
  console.log(pc.bold('Summary:'));
  console.log(
    `  ${pc.green(`${passed} passed`)} | ${pc.yellow(`${warnings} warnings`)} | ${pc.red(`${failed} failed`)}`
  );
  console.log();

  if (failed > 0) {
    console.log(pc.red('✗ Some critical checks failed. Please fix the issues above.'));
    console.log();
    process.exit(1);
  } else if (warnings > 0) {
    console.log(pc.yellow('⚠ Project is functional but has some warnings.'));
    console.log();
  } else {
    console.log(pc.green('✓ Project is healthy! All checks passed.'));
    console.log();
  }
}

async function checkHikmaConfig(): Promise<CheckResult> {
  const configPath = resolve(process.cwd(), 'hikma.json');
  if (!existsSync(configPath)) {
    return {
      name: 'HikmaUI Configuration',
      status: 'fail',
      message: 'hikma.json not found',
      details: 'Run `hikma init` to initialize HikmaUI',
    };
  }

  try {
    const content = await readFile(configPath, 'utf-8');
    const config = JSON.parse(content);

    if (!config.framework || !config.componentsDir) {
      return {
        name: 'HikmaUI Configuration',
        status: 'warn',
        message: 'hikma.json is incomplete',
        details: 'Some required fields are missing. Re-run `hikma init`',
      };
    }

    return {
      name: 'HikmaUI Configuration',
      status: 'pass',
      message: `Configuration found (${config.framework})`,
    };
  } catch {
    return {
      name: 'HikmaUI Configuration',
      status: 'fail',
      message: 'hikma.json is invalid',
      details: 'Configuration file exists but contains invalid JSON',
    };
  }
}

async function checkHikmaConfigJS(): Promise<CheckResult> {
  const configPath = resolve(process.cwd(), 'hikma.config.js');
  if (!existsSync(configPath)) {
    return {
      name: 'HikmaUI Config File',
      status: 'warn',
      message: 'hikma.config.js not found',
      details: 'Optional but recommended for customization',
    };
  }

  return {
    name: 'HikmaUI Config File',
    status: 'pass',
    message: 'hikma.config.js found',
  };
}

async function checkComponentsDirectory(): Promise<CheckResult> {
  try {
    const configPath = resolve(process.cwd(), 'hikma.json');
    const content = await readFile(configPath, 'utf-8');
    const config = JSON.parse(content);

    const componentsDir = resolve(process.cwd(), config.componentsDir);
    if (!existsSync(componentsDir)) {
      return {
        name: 'Components Directory',
        status: 'warn',
        message: `Directory not found: ${config.componentsDir}`,
        details: 'Will be created automatically when adding components',
      };
    }

    return {
      name: 'Components Directory',
      status: 'pass',
      message: `Components directory exists: ${config.componentsDir}`,
    };
  } catch {
    return {
      name: 'Components Directory',
      status: 'warn',
      message: 'Could not verify components directory',
    };
  }
}

async function checkCoreDependency(): Promise<CheckResult> {
  try {
    const packagePath = resolve(process.cwd(), 'package.json');
    if (!existsSync(packagePath)) {
      return {
        name: '@hikmaui/core Dependency',
        status: 'fail',
        message: 'package.json not found',
        details: 'Cannot verify dependencies without package.json',
      };
    }

    const content = await readFile(packagePath, 'utf-8');
    const pkg = JSON.parse(content);

    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    if (!deps['@hikmaui/core']) {
      return {
        name: '@hikmaui/core Dependency',
        status: 'fail',
        message: '@hikmaui/core not installed',
        details: 'Install with: pnpm add @hikmaui/core',
      };
    }

    return {
      name: '@hikmaui/core Dependency',
      status: 'pass',
      message: `@hikmaui/core installed (${deps['@hikmaui/core']})`,
    };
  } catch {
    return {
      name: '@hikmaui/core Dependency',
      status: 'fail',
      message: 'Could not verify dependency',
    };
  }
}

async function checkReactVersion(): Promise<CheckResult> {
  try {
    const packagePath = resolve(process.cwd(), 'package.json');
    const content = await readFile(packagePath, 'utf-8');
    const pkg = JSON.parse(content);

    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    if (!deps.react) {
      return {
        name: 'React Version',
        status: 'warn',
        message: 'React not found',
        details: 'Skip if not using React framework',
      };
    }

    const version = deps.react.replace(/[^0-9.]/g, '');
    const major = Number.parseInt(version.split('.')[0]);

    if (major < 18) {
      return {
        name: 'React Version',
        status: 'warn',
        message: `React ${version} detected`,
        details: 'React 18+ recommended for best compatibility',
      };
    }

    return {
      name: 'React Version',
      status: 'pass',
      message: `React ${version} installed`,
    };
  } catch {
    return {
      name: 'React Version',
      status: 'warn',
      message: 'Could not verify React version',
    };
  }
}

async function checkTypeScriptConfig(): Promise<CheckResult> {
  const tsconfigPath = resolve(process.cwd(), 'tsconfig.json');
  if (!existsSync(tsconfigPath)) {
    return {
      name: 'TypeScript Configuration',
      status: 'warn',
      message: 'tsconfig.json not found',
      details: 'TypeScript is recommended for better type safety',
    };
  }

  try {
    const content = await readFile(tsconfigPath, 'utf-8');
    const config = JSON.parse(content);

    // Check for important compiler options
    const compilerOptions = config.compilerOptions || {};
    const warnings: string[] = [];

    if (!compilerOptions.jsx) {
      warnings.push('jsx not configured');
    }
    if (!compilerOptions.module) {
      warnings.push('module not configured');
    }

    if (warnings.length > 0) {
      return {
        name: 'TypeScript Configuration',
        status: 'warn',
        message: 'tsconfig.json needs updates',
        details: warnings.join(', '),
      };
    }

    return {
      name: 'TypeScript Configuration',
      status: 'pass',
      message: 'TypeScript configured correctly',
    };
  } catch {
    return {
      name: 'TypeScript Configuration',
      status: 'warn',
      message: 'tsconfig.json is invalid',
    };
  }
}

async function checkPackageManager(): Promise<CheckResult> {
  try {
    // Check for pnpm
    try {
      const { stdout } = await execAsync('pnpm --version');
      return {
        name: 'Package Manager',
        status: 'pass',
        message: `pnpm ${stdout.trim()} detected`,
      };
    } catch {
      // Fall through to check other managers
    }

    // Check for npm
    try {
      const { stdout } = await execAsync('npm --version');
      return {
        name: 'Package Manager',
        status: 'pass',
        message: `npm ${stdout.trim()} detected`,
        details: 'pnpm recommended for better performance',
      };
    } catch {
      // Fall through
    }

    // Check for yarn
    try {
      const { stdout } = await execAsync('yarn --version');
      return {
        name: 'Package Manager',
        status: 'pass',
        message: `yarn ${stdout.trim()} detected`,
        details: 'pnpm recommended for better performance',
      };
    } catch {
      // Fall through
    }

    return {
      name: 'Package Manager',
      status: 'fail',
      message: 'No package manager found',
      details: 'Install pnpm, npm, or yarn',
    };
  } catch {
    return {
      name: 'Package Manager',
      status: 'warn',
      message: 'Could not detect package manager',
    };
  }
}

async function checkNodeVersion(): Promise<CheckResult> {
  try {
    const { stdout } = await execAsync('node --version');
    const version = stdout.trim().replace('v', '');
    const major = Number.parseInt(version.split('.')[0]);

    if (major < 18) {
      return {
        name: 'Node.js Version',
        status: 'warn',
        message: `Node.js ${version} detected`,
        details: 'Node.js 18+ recommended',
      };
    }

    return {
      name: 'Node.js Version',
      status: 'pass',
      message: `Node.js ${version} installed`,
    };
  } catch {
    return {
      name: 'Node.js Version',
      status: 'fail',
      message: 'Could not detect Node.js version',
    };
  }
}
