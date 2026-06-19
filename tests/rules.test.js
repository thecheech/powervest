const { test } = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

const root = path.join(__dirname, '..');

test('rule copies are in sync with AGENTS.md', () => {
  // check-rule-copies.js exits non-zero (throwing here) on any drift.
  const out = execFileSync('node', ['scripts/check-rule-copies.js'], { cwd: root, encoding: 'utf8' });
  assert.match(out, /Rule copies match AGENTS\.md/);
});

test('the instruction builder produces a mode-tagged ruleset for every level', () => {
  const { getPowervestInstructions } = require('../hooks/powervest-instructions');
  for (const mode of ['lite', 'full', 'ultra']) {
    const text = getPowervestInstructions(mode);
    assert.match(text, new RegExp('POWERVEST MODE ACTIVE — level: ' + mode));
    assert.match(text, /launch ladder/i);
  }
});

test('off and unknown modes still resolve to a usable ruleset', () => {
  const { getPowervestInstructions } = require('../hooks/powervest-instructions');
  // Unknown falls back to full; the builder never returns empty.
  assert.ok(getPowervestInstructions('nonsense').length > 100);
});
