#!/usr/bin/env node
// powervest — UserPromptSubmit hook
//
// Watches each user prompt for a `/powervest <level>` switch or a deactivation
// phrase, and persists the new mode so the next turn's injection follows it.

const { getDefaultMode, isDeactivationCommand } = require('./powervest-config');
const { clearMode, setMode, writeHookOutput } = require('./powervest-runtime');

let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => { input += chunk; });
process.stdin.on('end', () => {
  try {
    let prompt = '';
    try {
      prompt = String(JSON.parse(input || '{}').prompt || '');
    } catch (e) {
      prompt = String(input || '');
    }

    const match = prompt.match(/^\s*\/(?:powervest:)?powervest\b\s*([a-z]*)/i);
    if (match) {
      const arg = (match[1] || '').toLowerCase();
      let mode;
      if (arg === 'lite') mode = 'lite';
      else if (arg === 'full') mode = 'full';
      else if (arg === 'ultra') mode = 'ultra';
      else if (arg === 'off') mode = 'off';
      else mode = getDefaultMode();

      if (mode && mode !== 'off') {
        setMode(mode);
        writeHookOutput('UserPromptSubmit', mode, 'POWERVEST MODE CHANGED — level: ' + mode);
      } else if (mode === 'off') {
        clearMode();
        writeHookOutput('UserPromptSubmit', 'off', 'POWERVEST MODE OFF');
      }
      return;
    }

    if (isDeactivationCommand(prompt)) {
      clearMode();
      writeHookOutput('UserPromptSubmit', 'off', 'POWERVEST MODE OFF');
    }
  } catch (e) {
    // Silent fail
  }
});
