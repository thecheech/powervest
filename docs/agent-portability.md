# Agent Portability

Powervest is an agent-portable skill distribution. The skills in `skills/` hold
the core behavior; host-specific files are adapters that make that behavior easy
to load in a given agent.

## Supported Adapters

| Host | Files | Notes |
|------|-------|-------|
| Claude Code | `.claude-plugin/plugin.json`, `commands/`, `hooks/claude-codex-hooks.json`, `hooks/` | Full plugin install with session activation, mode tracking, and commands. |
| Codex | `.codex-plugin/plugin.json`, `hooks/claude-codex-hooks.json`, `hooks/`, `skills/` | Plugin install with the same skills plus lifecycle hooks for activation and mode tracking. |
| OpenCode | `.opencode/plugins/powervest.mjs`, `.opencode/command/`, `hooks/`, `skills/` | Server plugin injects the ruleset each turn via `experimental.chat.system.transform` and persists `/powervest` switches; reuses the shared instruction builder. |
| Gemini CLI / Antigravity | `gemini-extension.json`, `AGENTS.md`, `commands/`, `skills/` | Extension manifest points `contextFileName` at `AGENTS.md` for always-on rules, and reuses the existing `commands/*.toml` and `skills/`. |
| Cursor | `.cursor/rules/powervest.mdc` | Always-on project rule. |
| Windsurf | `.windsurf/rules/powervest.md` | Project rule. |
| Cline | `.clinerules/powervest.md` | Project rule. |
| GitHub Copilot | `.github/copilot-instructions.md` | Repository instruction file. |
| Kiro | `.kiro/steering/powervest.md` | Steering rule; copy globally or into a project. |
| Generic agents (`AGENTS.md` readers) | `AGENTS.md` or `.agents/rules/powervest.md` | Copy the compact rule file. Picked up natively by Codex, OpenCode, and other `AGENTS.md`-aware tools. |
| Any skill-capable host | `skills/*/SKILL.md` | Load the skill files directly. |

## Adapter Rule

Keep adapters thin. When a host supports skills or hooks, point it at the
existing `skills/` and `hooks/` files. When a host only supports project
instructions, keep its copied rule text aligned with `AGENTS.md` — run
`node scripts/check-rule-copies.js` to verify they have not drifted.

## Portable Behavior

- `skills/powervest/SKILL.md`: ship-to-market mode, the launch ladder
- `skills/powervest-review/SKILL.md`: missing-GTM-surface review of a diff
- `skills/powervest-audit/SKILL.md`: whole-repo launch-blocker audit
- `skills/powervest-debt/SKILL.md`: harvest `powervest:` deferrals into a tracked ledger
- `skills/powervest-gain/SKILL.md`: measured GTM-completeness scoreboard
- `skills/powervest-help/SKILL.md`: quick reference
- `AGENTS.md`: compact always-on instruction set for agents without skill support
