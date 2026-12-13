#!/usr/bin/env node
/**
 * ucm-ai - Universal Coding Memory installer
 * Installs UCM skill folders to agent-specific locations
 */

import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { existsSync, mkdirSync, cpSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { glob } from 'glob';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, '..');
const SKILLS_SRC = join(ROOT, 'skills');
const VERSION_FILE = join(ROOT, 'VERSION');
const UCM_MD = join(ROOT, 'UCM.md');

const AGENTS = {
  'ds-harness': {
    name: 'DeepSeek Harness (DSH)',
    configDir: (profile = 'desktop') => join(homedir(), '.dsh', 'profiles', profile, 'skills'),
    globalDir: () => join(homedir(), '.dsh', 'skills'),
    entryFile: (profile = 'desktop') => join(homedir(), '.dsh', 'profiles', profile, 'AGENTS.md'),
    detect: () => existsSync(join(homedir(), '.dsh')),
    installCmd: 'dsh plugin --profile <profile> add ucm-ai'
  },
  'antigravity': {
    name: 'Antigravity (agy)',
    configDir: () => join(homedir(), '.config', 'antigravity', 'skills'),
    globalDir: () => join(homedir(), '.config', 'antigravity', 'skills'),
    entryFile: () => join(homedir(), '.config', 'antigravity', 'AGENTS.md'),
    detect: () => existsSync(join(homedir(), '.config', 'antigravity')) || existsSync(join(homedir(), '.agy')),
    installCmd: 'agy plugin install ucm-ai'
  },
  'claude-code': {
    name: 'Claude Code',
    configDir: () => join(homedir(), '.claude', 'skills'),
    globalDir: () => join(homedir(), '.claude', 'skills'),
    entryFile: () => join(homedir(), '.claude', 'CLAUDE.md'),
    detect: () => existsSync(join(homedir(), '.claude')),
    installCmd: 'claude plugin add ucm-ai'
  },
  'codex': {
    name: 'Codex',
    configDir: () => join(homedir(), '.codex', 'skills'),
    globalDir: () => join(homedir(), '.codex', 'skills'),
    entryFile: () => join(homedir(), '.codex', 'AGENTS.md'),
    detect: () => existsSync(join(homedir(), '.codex')),
    installCmd: 'codex plugin add ucm-ai'
  },
  'cursor': {
    name: 'Cursor',
    configDir: () => join(homedir(), '.cursor', 'skills'),
    globalDir: () => join(homedir(), '.cursor', 'skills'),
    entryFile: () => join(homedir(), '.cursor', 'AGENTS.md'),
    detect: () => existsSync(join(homedir(), '.cursor')),
    installCmd: 'agent plugin add ucm-ai'
  },
  'cline': {
    name: 'Cline',
    configDir: () => join(homedir(), '.cline', 'skills'),
    globalDir: () => join(homedir(), '.cline', 'skills'),
    entryFile: () => join(homedir(), '.cline', 'AGENTS.md'),
    detect: () => existsSync(join(homedir(), '.cline')),
    installCmd: 'cline plugin add ucm-ai'
  },
  'gemini': {
    name: 'Gemini CLI',
    configDir: () => join(homedir(), '.gemini', 'skills'),
    globalDir: () => join(homedir(), '.gemini', 'skills'),
    entryFile: () => join(homedir(), '.gemini', 'GEMINI.md'),
    detect: () => existsSync(join(homedir(), '.gemini')),
    installCmd: 'gemini plugin add ucm-ai'
  },
  'qwen': {
    name: 'Qwen Code',
    configDir: () => join(homedir(), '.qwen', 'skills'),
    globalDir: () => join(homedir(), '.qwen', 'skills'),
    entryFile: () => join(homedir(), '.qwen', 'QWEN.md'),
    detect: () => existsSync(join(homedir(), '.qwen')),
    installCmd: 'qwen plugin add ucm-ai'
  },
  'kimi': {
    name: 'Kimi Code',
    configDir: () => join(homedir(), '.kimi', 'skills'),
    globalDir: () => join(homedir(), '.kimi', 'skills'),
    entryFile: () => join(homedir(), '.kimi', 'KIMI.md'),
    detect: () => existsSync(join(homedir(), '.kimi')),
    installCmd: 'kimi plugin add ucm-ai'
  },
  'opencode': {
    name: 'OpenCode',
    configDir: () => join(homedir(), '.config', 'opencode', 'skills'),
    globalDir: () => join(homedir(), '.config', 'opencode', 'skills'),
    entryFile: () => join(homedir(), '.config', 'opencode', 'AGENTS.md'),
    detect: () => existsSync(join(homedir(), '.config', 'opencode')),
    installCmd: 'opencode plugin add ucm-ai'
  },
  'amp': {
    name: 'Amp',
    configDir: () => join(homedir(), '.amp', 'skills'),
    globalDir: () => join(homedir(), '.amp', 'skills'),
    entryFile: () => join(homedir(), '.amp', 'AGENTS.md'),
    detect: () => existsSync(join(homedir(), '.amp')),
    installCmd: 'amp plugin add ucm-ai'
  },
  'hermes': {
    name: 'Hermes',
    configDir: () => join(homedir(), '.hermes', 'skills'),
    globalDir: () => join(homedir(), '.hermes', 'skills'),
    entryFile: () => join(homedir(), '.hermes', 'AGENTS.md'),
    detect: () => existsSync(join(homedir(), '.hermes')),
    installCmd: 'hermes plugin add ucm-ai'
  },
  'copilot': {
    name: 'GitHub Copilot (VS Code)',
    configDir: () => join(homedir(), '.vscode', 'skills'),
    globalDir: () => join(homedir(), '.vscode', 'skills'),
    entryFile: () => join(homedir(), '.vscode', 'AGENTS.md'),
    detect: () => existsSync(join(homedir(), '.vscode')),
    installCmd: 'copilot plugin add ucm-ai'
  },
  'skills-dir': {
    name: 'Skills Directory (generic)',
    configDir: () => join(homedir(), '.agents', 'skills'),
    globalDir: () => join(homedir(), '.agents', 'skills'),
    entryFile: () => join(homedir(), '.agents', 'AGENTS.md'),
    detect: () => true, // always available as fallback
    installCmd: 'npx skills add asepddev/ucm-skill'
  }
};

const POINTER_BLOCK = `<!-- ucm:start -->
## Universal Coding Memory (UCM)
For portable project memory across AI coding sessions, read \`UCM.md\` (core) and the skill for the task:
- Core: \`skills/ucm-core/SKILL.md\`
- User-Friendly Output: \`skills/ucm-user-friendly/SKILL.md\`

Before starting a coding session, follow the core's "Session Start" section: recover context from \`.ucm/\`, verify against source, then proceed.

To update UCM later: run \`npx ucm-ai --update\` or download \`UCM.md\` again.
<!-- ucm:end -->`;

async function main() {
  const args = process.argv.slice(2);
  
  if (args.includes('--help') || args.includes('-h')) {
    showHelp();
    return;
  }
  
  if (args.includes('--version') || args.includes('-v')) {
    showVersion();
    return;
  }
  
  if (args.includes('--update')) {
    await update();
    return;
  }
  
  if (args.includes('--remove')) {
    await remove();
    return;
  }
  
  await install();
}

function showHelp() {
  console.log(`
${chalk.bold('ucm-ai')} - Universal Coding Memory installer

${chalk.cyan('Usage:')}
  npx ucm-ai                    Interactive install wizard
  npx ucm-ai --update           Update existing installation
  npx ucm-ai --remove           Remove UCM skills
  npx ucm-ai --help             Show this help
  npx ucm-ai --version          Show version

${chalk.cyan('Supported agents:')}
  ${Object.entries(AGENTS).map(([k, v]) => `${k}: ${v.name}`).join('\n  ')}

${chalk.cyan('What it does:')}
  1. Detects which AI coding agents you have installed
  2. Lets you pick which agents to install UCM for
  2. Copies skill folders to each agent's config directory
  3. Appends a pointer block to each agent's entry file (CLAUDE.md, AGENTS.md, etc.)
  4. UCM loads automatically on next session start

${chalk.cyan('Skills included:')}
  - ucm-core: Core workflow (session start/end, memory sync, etc.)
  - ucm-user-friendly: Ensures output uses user-friendly language, not dev jargon

${chalk.cyan('Single-file fallback:')}
  If you only want the core rules without skills, copy UCM.md to your project
  and add the pointer block manually to your entry file.
`);
}

function showVersion() {
  let version = '1.0.0';
  if (existsSync(VERSION_FILE)) {
    version = readFileSync(VERSION_FILE, 'utf-8').trim();
  }
  console.log(`ucm-ai v${version}`);
}

async function detectAgents() {
  const detected = [];
  for (const [id, config] of Object.entries(AGENTS)) {
    if (config.detect()) {
      detected.push({ id, ...config });
    }
  }
  return detected;
}

async function install() {
  console.log(chalk.bold('\n📦 Universal Coding Memory (UCM) Installer\n'));
  
  // Step 1: Detect agents
  console.log(chalk.gray('Detecting installed agents...'));
  const detected = await detectAgents();
  
  if (detected.length === 0) {
    console.log(chalk.yellow('No known agents detected. You can still install to a custom location.'));
  } else {
    console.log(chalk.green('Detected:'), detected.map(a => a.name).join(', '));
  }
  
  // Step 2: Ask which agents to install for
  const agentChoices = detected.map(a => ({
    name: `${a.name} (${a.id})`,
    value: a.id,
    checked: true
  }));
  
  agentChoices.push({ name: 'Custom location...', value: 'custom' });
  agentChoices.push(new inquirer.Separator());
  agentChoices.push({ name: 'All detected agents', value: 'all' });
  
  const { agents } = await inquirer.prompt([{
    type: 'checkbox',
    name: 'agents',
    message: 'Which agents should UCM be installed for?',
    choices: agentChoices,
    validate: input => input.length > 0 || 'Select at least one agent'
  }]);
  
  let targetAgents = agents.includes('all') 
    ? detected.map(a => a.id) 
    : agents.filter(a => a !== 'custom');
  
  // Step 3: Ask scope (project vs global)
  const { scope } = await inquirer.prompt([{
    type: 'list',
    name: 'scope',
    message: 'Install scope:',
    choices: [
      { name: 'Project only (current directory)', value: 'project' },
      { name: 'Global (all projects for this user)', value: 'global' },
      { name: 'Both', value: 'both' }
    ],
    default: 'project'
  }]);
  
  // Step 4: Confirm
  console.log(chalk.bold('\n📋 Install Plan:'));
  console.log(`  Agents: ${targetAgents.map(id => AGENTS[id]?.name || id).join(', ')}`);
  console.log(`  Scope: ${scope}`);
  console.log(`  Skills: ucm-core, ucm-user-friendly`);
  
  const { confirm } = await inquirer.prompt([{
    type: 'confirm',
    name: 'confirm',
    message: 'Proceed with installation?',
    default: true
  }]);
  
  if (!confirm) {
    console.log(chalk.yellow('Installation cancelled.'));
    return;
  }
  
  // Step 5: Install
  console.log(chalk.bold('\n⚙️  Installing...\n'));
  
  for (const agentId of targetAgents) {
    const agent = AGENTS[agentId];
    if (!agent) {
      console.log(chalk.yellow(`  ⚠ Unknown agent: ${agentId}`));
      continue;
    }
    
    const dirs = [];
    if (scope === 'project' || scope === 'both') {
      dirs.push({ type: 'project', path: process.cwd() });
    }
    if (scope === 'global' || scope === 'both') {
      dirs.push({ type: 'global', path: agent.globalDir() });
    }
    
    for (const dir of dirs) {
      await installForAgent(agent, dir.path, dir.type);
    }
  }
  
  console.log(chalk.green('\n✅ Installation complete!'));
  console.log(chalk.gray('\nStart a new session in your agent for UCM to load.'));
  console.log(chalk.gray('Run `npx ucm-ai --update` to update in the future.\n'));
}

async function installForAgent(agent, baseDir, scopeType) {
  const skillsDir = agent.configDir ? agent.configDir() : join(baseDir, '.agents', 'skills');
  const entryFile = agent.entryFile ? agent.entryFile() : join(baseDir, 'AGENTS.md');
  
  // Create skills directory
  const targetSkillsDir = join(skillsDir, 'ucm-core');
  const targetUserFriendlyDir = join(skillsDir, 'ucm-user-friendly');
  
  mkdirSync(targetSkillsDir, { recursive: true });
  mkdirSync(targetUserFriendlyDir, { recursive: true });
  
  // Copy skill folders
  cpSync(join(SKILLS_SRC, 'ucm-core'), targetSkillsDir, { recursive: true });
  cpSync(join(SKILLS_SRC, 'ucm-user-friendly'), targetUserFriendlyDir, { recursive: true });
  
  // Copy UCM.md core file
  cpSync(UCM_MD, join(skillsDir, 'UCM.md'));
  
  // Append pointer block to entry file
  await appendPointerBlock(entryFile);
  
  console.log(chalk.green(`  ✅ ${agent.name} (${scopeType})`));
  console.log(chalk.gray(`     Skills: ${skillsDir}`));
  console.log(chalk.gray(`     Entry:  ${entryFile}`));
}

async function appendPointerBlock(entryFile) {
  const dir = dirname(entryFile);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  
  let content = '';
  if (existsSync(entryFile)) {
    content = readFileSync(entryFile, 'utf-8');
    
    // Remove existing UCM block if present
    const startMarker = '<!-- ucm:start -->';
    const endMarker = '<!-- ucm:end -->';
    const startIdx = content.indexOf(startMarker);
    const endIdx = content.indexOf(endMarker);
    
    if (startIdx !== -1 && endIdx !== -1) {
      content = content.slice(0, startIdx) + content.slice(endIdx + endMarker.length);
    }
  }
  
  // Append new block
  content = content.trimEnd() + '\n\n' + POINTER_BLOCK + '\n';
  writeFileSync(entryFile, content, 'utf-8');
}

async function update() {
  console.log(chalk.bold('\n🔄 Updating UCM...\n'));
  
  const detected = await detectAgents();
  
  for (const agent of detected) {
    const globalDir = agent.globalDir();
    if (existsSync(join(globalDir, 'ucm-core'))) {
      // Update global
      await installForAgent(agent, globalDir, 'global');
    }
    
    // Check project dirs (would need to track installed projects)
    // For now, just update global
  }
  
  console.log(chalk.green('\n✅ Update complete!'));
  console.log(chalk.gray('Start a new session for changes to take effect.\n'));
}

async function remove() {
  console.log(chalk.bold('\n🗑️  Removing UCM...\n'));
  
  const detected = await detectAgents();
  
  for (const agent of detected) {
    const globalDir = agent.globalDir();
    const skillsDir = join(globalDir, 'ucm-core');
    const userFriendlyDir = join(globalDir, 'ucm-user-friendly');
    
    if (existsSync(skillsDir)) {
      // Remove skill directories
      // Note: In real implementation, use fs.rm with recursive
      console.log(chalk.yellow(`  ⚠ Manual removal needed for ${agent.name}:`));
      console.log(chalk.gray(`     rm -rf "${skillsDir}"`));
      console.log(chalk.gray(`     rm -rf "${userFriendlyDir}"`));
      console.log(chalk.gray(`     Remove UCM block from entry file`));
    }
  }
  
  console.log(chalk.green('\n✅ Removal instructions shown above.'));
}

main().catch(err => {
  console.error(chalk.red('Error:'), err.message);
  process.exit(1);
});