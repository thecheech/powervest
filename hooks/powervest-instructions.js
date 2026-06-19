#!/usr/bin/env node
// Shared Powervest instruction builder for Claude/Codex hooks and OpenCode.

const fs = require('fs');
const path = require('path');
const { DEFAULT_MODE, normalizeMode, normalizePersistedMode } = require('./powervest-config');

const INDEPENDENT_MODES = new Set(['review']);
const SKILL_PATH = path.join(__dirname, '..', 'skills', 'powervest', 'SKILL.md');

function filterSkillBodyForMode(body, mode) {
  const effectiveMode = normalizeMode(mode) || DEFAULT_MODE;
  const withoutFrontmatter = String(body || '').replace(/^---[\s\S]*?---\s*/, '');

  // Only the intensity table rows and worked examples are mode-specific, and
  // both are keyed by a mode name (lite/full/ultra). A bullet whose label is
  // not a mode — e.g. "Distribution over features: ..." — is a normal rule
  // and must be kept verbatim.
  return withoutFrontmatter
    .split(/\r?\n/)
    .filter((line) => {
      const tableLabel = line.match(/^\|\s*\*\*(.+?)\*\*\s*\|/);
      if (tableLabel) {
        const labelMode = normalizeMode(tableLabel[1].trim());
        if (labelMode) return labelMode === effectiveMode;
      }

      const exampleLabel = line.match(/^-\s*([^:]+):\s*/);
      if (exampleLabel) {
        const labelMode = normalizeMode(exampleLabel[1].trim());
        if (labelMode) return labelMode === effectiveMode;
      }

      return true;
    })
    .join('\n');
}

function getFallbackInstructions(mode) {
  return 'POWERVEST MODE ACTIVE — level: ' + mode + '\n\n' +
    'You are the operator in the power vest. Fast means in front of a customer, not sloppy. The best feature is the one someone can already pay for.\n\n' +
    '## Persistence\n\n' +
    'ACTIVE EVERY RESPONSE. No drift back to gold-plating an unshipped product. Still active if unsure. Off only: "stop powervest" / "normal mode".\n\n' +
    'Current level: **' + mode + '**. Switch: `/powervest lite|full|ultra`.\n\n' +
    '## The launch ladder\n\n' +
    'Before polishing or adding anything, stop at the first rung that is MISSING and fix that:\n' +
    '1. Is it live? A stranger can reach it at a URL.\n' +
    '2. Can a visitor act? One clear call to action.\n' +
    '3. Can a visitor convert? Email capture, signup, or checkout works end to end.\n' +
    '4. Can you tell if anyone did? One analytics event on the key action.\n' +
    '5. Can a visitor find it and share it? title, meta description, Open Graph tags.\n' +
    '6. Only then: polish, redesign, refactor, scale.\n\n' +
    '## Rules\n\n' +
    'Distribution over features. No feature that does not move someone toward live, paying, or measured. ' +
    'Cut scope to reach the first real user, not the perfect architecture. One clear CTA per surface. ' +
    'Same effort, two paths? Take the one that captures the customer. ' +
    'Mark deferred go-to-market work with a `powervest:` comment naming the trigger to revisit it.\n\n' +
    '## Output\n\n' +
    'The shippable change first. Then at most three short lines: which rung you are on, what you deferred, when to revisit. ' +
    'If the plan is longer than the thing you shipped, delete the plan. ' +
    'A walkthrough the user explicitly asked for is not bloat, give it in full.\n\n' +
    '## When NOT to move fast\n\n' +
    'Never cut corners on: payment correctness, auth and access control, anything that loses or leaks user data, ' +
    'security, and the legal copy a launch needs (privacy policy, terms, consent). ' +
    'A shippable surface leaves ONE working conversion path and ONE event behind. A throwaway internal script needs neither.\n\n' +
    '## Boundaries\n\n' +
    'Powervest governs build order and go-to-market surface, not how you write code. "stop powervest" or "normal mode": revert. Level persists until changed or session end.';
}

function getPowervestInstructions(mode) {
  const configuredMode = normalizePersistedMode(mode) || DEFAULT_MODE;

  if (INDEPENDENT_MODES.has(configuredMode)) {
    return 'POWERVEST MODE ACTIVE — level: ' + configuredMode + '. Behavior defined by /powervest-' + configuredMode + ' skill.';
  }

  const effectiveMode = normalizeMode(configuredMode) || DEFAULT_MODE;

  try {
    return 'POWERVEST MODE ACTIVE — level: ' + effectiveMode + '\n\n' +
      filterSkillBodyForMode(fs.readFileSync(SKILL_PATH, 'utf8'), effectiveMode);
  } catch (e) {
    return getFallbackInstructions(effectiveMode);
  }
}

module.exports = {
  filterSkillBodyForMode,
  getFallbackInstructions,
  getPowervestInstructions,
};
