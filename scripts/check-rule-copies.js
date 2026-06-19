#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

function read(relPath) {
  return fs.readFileSync(path.join(root, relPath), 'utf8').replace(/\r\n/g, '\n').trim();
}

function stripFrontmatter(text) {
  return text.replace(/^---\n[\s\S]*?\n---\n*/, '').trim();
}

const agents = read('AGENTS.md');
const canonical = agents.replace(/\n\n\(Yes, this file also applies[\s\S]*?\)$/, '').trim();

// Compact copies: same body as AGENTS.md, host-specific frontmatter stripped.
const copies = [
  ['.cursor/rules/powervest.mdc', stripFrontmatter],
  ['.windsurf/rules/powervest.md', (text) => text.trim()],
  ['.clinerules/powervest.md', (text) => text.trim()],
  ['.agents/rules/powervest.md', (text) => text.trim()],
  ['.github/copilot-instructions.md', (text) => text.trim()],
  ['.kiro/steering/powervest.md', stripFrontmatter],
];

let failed = false;

for (const [relPath, normalize] of copies) {
  const actual = normalize(read(relPath));
  if (actual !== canonical) {
    console.error(`${relPath} drifted from AGENTS.md`);
    failed = true;
  }
}

// SKILL.md is the runtime source of truth and is longer than the compact body,
// so it cannot be byte-compared. powervest: canary, not full equality. Assert
// the load-bearing rules survive verbatim in both the source and AGENTS.md.
// Changing a rule's wording trips this, the reminder to propagate it everywhere.
const INVARIANTS = [
  'the operator in the power vest',          // persona
  'Distribution over features',              // the headline rule
  'someone can already pay for',             // the thesis
  // the launch-ladder rungs, pinned so a reword can't silently drop one
  'Is it live?',
  'Can a visitor act?',
  'Can a visitor convert?',
  'Can you tell if anyone did?',
  'find it and share it',
  // the "not reckless about" safety carve-outs: pin each
  'payment correctness',
  'auth and access control',
  'loses or leaks user data',
  'security',
  'privacy policy, terms',
  'ONE working conversion path and ONE event', // the unfinished-launch promise
];

const skill = read('skills/powervest/SKILL.md');
const sources = [['skills/powervest/SKILL.md', skill], ['AGENTS.md', agents]];
for (const phrase of INVARIANTS) {
  for (const [label, text] of sources) {
    if (!text.includes(phrase)) {
      console.error(`${label} is missing rule invariant: "${phrase}"`);
      failed = true;
    }
  }
}

if (failed) {
  console.error('Update the copied rule text, AGENTS.md, or SKILL.md so the shared rules match.');
  process.exit(1);
}

console.log(`Rule copies match AGENTS.md; ${INVARIANTS.length} rule invariants present in SKILL.md and AGENTS.md.`);
