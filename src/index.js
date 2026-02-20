import { Command } from 'commander';
import chalk from 'chalk';
import { loadConfig, setConfig, saveConfig } from './config.js';
import { listProjects, listBuilds, getBuild, startBuild } from './api.js';

const program = new Command();

program
  .name('appveyor')
  .description('CLI for AppVeyor CI/CD platform')
  .version('1.0.0');

// Configure command
program
  .command('configure')
  .description('Configure API credentials and settings')
  .option('--api-key <key>', 'AppVeyor API key')
  .option('--account-name <name>', 'AppVeyor account name')
  .option('--base-url <url>', 'API base URL')
  .action((options) => {
    if (options.apiKey) setConfig('apiKey', options.apiKey);
    if (options.accountName) setConfig('accountName', options.accountName);
    if (options.baseUrl) setConfig('baseUrl', options.baseUrl);

    console.log(chalk.green('✓ Configuration saved'));
    console.log('\nCurrent configuration:');
    const config = loadConfig();
    console.log(JSON.stringify({
      baseUrl: config.baseUrl,
      accountName: config.accountName,
      apiKey: config.apiKey ? '***' + config.apiKey.slice(-4) : 'Not set'
    }, null, 2));
  });

// Projects command
program
  .command('projects:list')
  .description('List all projects')
  .option('--json', 'Output raw JSON response')
  .action(async (options) => {
    try {
      const result = await listProjects();

      if (options.json) {
        console.log(JSON.stringify(result, null, 2));
      } else {
        console.log(chalk.blue('Projects:'));
        result.forEach(project => {
          console.log(`  • ${project.name} (${project.slug})`);
        });
      }
    } catch (error) {
      console.error(chalk.red('✗ Error:'), error.message);
      process.exit(1);
    }
  });

// Builds commands
program
  .command('builds:list <project>')
  .description('List recent builds for a project')
  .option('--account <name>', 'Account name (overrides config)')
  .option('--json', 'Output raw JSON response')
  .action(async (project, options) => {
    try {
      const result = await listBuilds(options.account, project);

      if (options.json) {
        console.log(JSON.stringify(result, null, 2));
      } else {
        console.log(chalk.blue(`Recent builds for ${project}:`));
        result.builds?.forEach(build => {
          const statusColor = build.status === 'success' ? chalk.green :
                            build.status === 'failed' ? chalk.red : chalk.yellow;
          console.log(`  • Build ${build.version} - ${statusColor(build.status)} (${build.branch})`);
        });
      }
    } catch (error) {
      console.error(chalk.red('✗ Error:'), error.message);
      process.exit(1);
    }
  });

program
  .command('builds:get <project> <version>')
  .description('Get build details')
  .option('--account <name>', 'Account name (overrides config)')
  .option('--json', 'Output raw JSON response')
  .action(async (project, version, options) => {
    try {
      const result = await getBuild(options.account, project, version);

      if (options.json) {
        console.log(JSON.stringify(result, null, 2));
      } else {
        const build = result.build;
        console.log(chalk.blue('Build Details:'));
        console.log(`  Project: ${build.project}`);
        console.log(`  Version: ${build.version}`);
        console.log(`  Status: ${build.status}`);
        console.log(`  Branch: ${build.branch}`);
        console.log(`  Commit: ${build.commitId?.substring(0, 7)}`);
        console.log(`  Message: ${build.message}`);
      }
    } catch (error) {
      console.error(chalk.red('✗ Error:'), error.message);
      process.exit(1);
    }
  });

program
  .command('deploy <project>')
  .description('Start a new build')
  .option('--account <name>', 'Account name (overrides config)')
  .option('--branch <name>', 'Branch to build')
  .option('--json', 'Output raw JSON response')
  .action(async (project, options) => {
    try {
      const result = await startBuild(options.account, project, {
        branch: options.branch
      });

      if (options.json) {
        console.log(JSON.stringify(result, null, 2));
      } else {
        console.log(chalk.green('✓ Build started'));
        console.log(`  Build ID: ${result.buildId}`);
        console.log(`  Version: ${result.version}`);
      }
    } catch (error) {
      console.error(chalk.red('✗ Error:'), error.message);
      process.exit(1);
    }
  });

// Config show command
program
  .command('config:show')
  .description('Show current configuration')
  .action(() => {
    const config = loadConfig();
    console.log(JSON.stringify({
      baseUrl: config.baseUrl,
      accountName: config.accountName,
      apiKey: config.apiKey ? '***' + config.apiKey.slice(-4) : 'Not set'
    }, null, 2));
  });

export default function() {
  program.parse();
}
