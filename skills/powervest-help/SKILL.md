---
name: powervest-help
description: >
  Quick-reference card for all powervest modes, skills, and commands.
  One-shot display, not a persistent mode. Trigger: /powervest-help,
  "powervest help", "what powervest commands", "how do I use powervest".
---

# Powervest Help

Display this reference card when invoked. One-shot, do NOT change mode,
write flag files, or persist anything.

## Levels

| Level | Trigger | What change |
|-------|---------|-------------|
| **Lite** | `/powervest lite` | Build what's asked, name the missing launch rung in one line. |
| **Full** | `/powervest` | The launch ladder enforced: live → CTA → convert → measure → find, before polish. Default. |
| **Ultra** | `/powervest ultra` | Distribution extremist. Won't add the next feature until the last is live, convertible, and measured. |

Level sticks until changed or session end.

## Skills

| Skill | Trigger | What it does |
|-------|---------|--------------|
| **powervest** | `/powervest` | Ship-to-market mode itself. Shortest path to a real user. |
| **powervest-review** | `/powervest-review` | GTM-surface review of the current changes: `L20: noconvert: CTA posts nowhere. Wire to /api/subscribe.` |
| **powervest-audit** | `/powervest-audit` | Whole-repo audit for what blocks launch. |
| **powervest-debt** | `/powervest-debt` | Harvest `powervest:` comments into a tracked GTM ledger. |
| **powervest-gain** | `/powervest-gain` | Measured-impact scoreboard: GTM-completeness with vs without. |
| **powervest-help** | `/powervest-help` | This card. |

Codex uses `@powervest`, `@powervest-review`, etc.; Claude Code and OpenCode
use the slash-command forms above.

## Deactivate

Say "stop powervest" or "normal mode". Resume anytime with `/powervest`.
`/powervest off` also works.

## Configure Default Mode

Default mode = `full`, auto-active every session. Change it:

**Environment variable** (highest priority):
```bash
export POWERVEST_DEFAULT_MODE=ultra
```

**Config file** (`~/.config/powervest/config.json`, Windows: `%APPDATA%\powervest\config.json`):
```json
{ "defaultMode": "lite" }
```

Set `"off"` to disable auto-activation on session start, activate manually
with `/powervest` when wanted.

Resolution: env var > config file > `full`.

## More

Full docs + examples: https://github.com/thecheech/powervest
