#!/usr/bin/env node
// powervest — Claude Code / Codex SessionStart activation hook
//
// Runs on every session start:
//   1. Writes flag file at the host's plugin/state dir (.powervest-active)
//   2. Emits the powervest ruleset as hidden SessionStart context

const { getDefaultMode } = require('./powervest-config');
const { getPowervestInstructions } = require('./powervest-instructions');
const {
  clearMode,
  isCodex,
  isCopilot,
  setMode,
  writeHookOutput,
} = require('./powervest-runtime');

const mode = getDefaultMode();

// "off" mode — skip activation entirely, don't write flag or emit rules
if (mode === 'off') {
  clearMode();
  const hookOutput = (isCodex || isCopilot) ? '' : 'OK';
  writeHookOutput('SessionStart', 'off', hookOutput);
  process.exit(0);
}

// 1. Write flag file (best-effort)
try {
  setMode(mode);
} catch (e) {
  // Silent fail — flag is best-effort, don't block the hook
}

// 2. Emit the powervest ruleset, filtered to the active intensity level.
const output = getPowervestInstructions(mode);

try {
  writeHookOutput('SessionStart', mode, output);
} catch (e) {
  // Silent fail — stdout closed/EPIPE at hook exit must not surface as a failure
}
