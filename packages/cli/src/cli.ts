#!/usr/bin/env node

/**
 * HikmaUI CLI
 * Command-line interface for HikmaUI
 */

import { program } from 'commander';
import { initCommand } from './commands/init';
import { addCommand } from './commands/add';
import { themeCommand } from './commands/theme';
import { listCommand } from './commands/list';
import { doctorCommand } from './commands/doctor';
import { diffCommand } from './commands/diff';
import { removeCommand } from './commands/remove';

const packageJson = require('../package.json');

program
  .name('hikma')
  .description('CLI tool for HikmaUI - The modern CSS framework')
  .version(packageJson.version);

// hikma init
program
  .command('init')
  .description('Initialize HikmaUI in your project')
  .option('-y, --yes', 'Skip prompts and use defaults')
  .action(initCommand);

// hikma add
program
  .command('add [components...]')
  .description('Add components to your project')
  .option('--all', 'Add all components')
  .option('--overwrite', 'Overwrite existing components without confirmation')
  .option('--force', 'Force update even if version is the same')
  .option('--skip-install', 'Skip automatic dependency installation')
  .action(addCommand);

// hikma theme
program
  .command('theme')
  .description('Create or modify theme')
  .option('--create', 'Create new theme')
  .option('--name <name>', 'Theme name')
  .action(themeCommand);

// hikma list
program
  .command('list')
  .description('List available components')
  .option('--category <category>', 'Filter by category (foundation, overlay, feedback, navigation, etc.)')
  .option('--search <query>', 'Search components by name or description')
  .option('--tag <tag>', 'Filter by tag')
  .option('-v, --verbose', 'Show detailed information')
  .action(listCommand);

// hikma diff
program
  .command('diff <component>')
  .description('Show differences between installed and registry versions')
  .action(diffCommand);

// hikma remove
program
  .command('remove <component>')
  .description('Remove a component from your project')
  .option('--force', 'Skip confirmation prompt')
  .action(removeCommand);

// hikma doctor
program
  .command('doctor')
  .description('Check project setup and validate configuration')
  .action(doctorCommand);

// Parse arguments
program.parse();
