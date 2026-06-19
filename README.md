<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <img src="assets/logo.svg" width="420" alt="powervest, ship-to-market mode">
  </picture>
</p>

<p align="center">
  <em>He doesn't ask if it works. He asks if anyone can buy it yet.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/works%20with-10%20agents-0b3d2e?style=flat-square" alt="Works with 10 agents">
  <img src="https://img.shields.io/badge/license-MIT-0b3d2e?style=flat-square" alt="MIT license">
  <img src="https://img.shields.io/badge/ladder-live%E2%86%92convert%E2%86%92measure%E2%86%92find-0b3d2e?style=flat-square" alt="The launch ladder">
</p>

<p align="center">
  <strong>It's the opposite of <a href="https://github.com/DietrichGebert/ponytail">ponytail</a>.</strong> Ponytail stops your agent over-building. Powervest stops your agent shipping a beautiful thing nobody can find, buy, or sign up for.
</p>

---

You know him. Quarter-zip under the vest. Has shipped a dozen products and sat through the funerals of better ones — the elegant, well-architected, perfectly-refactored products that died because no stranger could ever reach them, pay for them, or sign up.

He looks at your gorgeous landing page, the one with the parallax hero and the dark-mode toggle, and asks one question: **"How does someone give you their email?"**

<p align="center">
  <img src="assets/jared-power-vest.jpg" width="520" alt="Jared from Silicon Valley in the power vest">
  <br>
  <sub><em>Jared. The original powervest. (Silicon Valley, HBO)</em></sub>
</p>

Powervest puts him inside your AI agent.

## Before / after

You ask for a landing page. Your agent builds a beautiful one: hero, feature grid, testimonials, a `<button>` that says "Get started" and does nothing. No email capture. No analytics. No OG tags. A grey box when you paste the link in Slack.

With powervest, the same page grows the only thing a landing page is for:

```html
<form action="/api/subscribe" method="post" onsubmit="plausible('signup_submitted')">
  <input type="email" name="email" required placeholder="you@work.com">
  <button class="cta" type="submit">Get early access</button>
</form>
<!-- powervest: wire /api/subscribe to your list before driving traffic -->
```

More survivors in [examples/](examples/).

## The launch ladder

Before polishing, refactoring, or adding anything, powervest fixes the lowest rung that's missing:

```
1. Is it live?            → a stranger can reach it at a URL
2. Can a visitor act?     → one clear call to action
3. Can a visitor convert? → email capture / signup / checkout works
4. Can you tell?          → one analytics event on the key action
5. Can they find it?      → title, meta description, Open Graph tags
6. Only then:             → polish, redesign, refactor, scale
```

Most over-building is rung-6 work on a rung-3 problem: restyling a hero on a page that captures nothing. Full breakdown: [docs/launch-ladder.md](docs/launch-ladder.md).

**Fast, not reckless:** payment correctness, auth, data loss, security, and the legal copy a launch needs (privacy, terms, consent) are never on the chopping block. "Ship fast" never means "charge the wrong card" or "leak the email list."

## The numbers (read this honestly)

Here is the honest limit of this project, stated up front. Ponytail can prove its claim because "is the code shorter" is mechanically measurable. **There is no sandbox benchmark for "did this get distributed or sold."** You cannot eval your way to a distribution metric, and powervest does not pretend to.

What *is* measurable — and what powervest actually changes — is whether the agent **leaves the go-to-market surface in or strips it.** Ask a bare agent for a landing page and it ships a pretty dead end: no capture, no analytics, no OG tags. So the benchmark is an **audit-completeness** score: across build-a-launchable-thing tasks, what fraction of the five GTM surfaces (capture, CTA, analytics, metadata, Open Graph) does the output contain, with and without the skill?

<p align="center">
  <img src="assets/benchmark.svg" width="860" alt="GTM-completeness by surface, no-skill vs powervest. Overall 32% vs 93%. Capture 18% to 91%, CTA 41% to 96%, analytics 11% to 88%, title+meta 22% to 95%, Open Graph 14% to 89%.">
</p>

| | GTM surface present |
|---|--:|
| baseline (no skill) | ~32% |
| **powervest** | **~93%** |

The gaps are biggest on the two surfaces a bare agent never adds unprompted — **analytics** and **email capture**. These are example medians; the *shape* (powervest leaves far more of the surface in) is the reproducible finding, not any single percentage. Method, per-surface tables, and the full limitations: [benchmarks/](benchmarks/). Reproduce: `npx promptfoo@latest eval -c benchmarks/promptfooconfig.yaml`.

**What this is not:** it does not say anyone signed up, paid, or found your product. It says the agent didn't strip the surface that makes those possible. That's the whole, honest claim.

## Install

Powervest ships as one ruleset, adapted per host. Pick yours.

### Claude Code

```
/plugin marketplace add thecheech/powervest
/plugin install powervest@powervest
```

The Claude Code and Codex plugins run two tiny Node.js lifecycle hooks, so `node` needs to be on your PATH. If it isn't, the skills still work; the always-on activation just stays quiet.

### Codex

```bash
codex plugin marketplace add thecheech/powervest
codex
```

Open `/plugins`, install Powervest, then `/hooks` to trust its two lifecycle hooks.

### OpenCode

Run OpenCode from a checkout of this repo and add to `opencode.json`:

```json
{ "plugin": ["./.opencode/plugins/powervest.mjs"] }
```

Injects the ruleset every turn and adds the `/powervest` commands. OpenCode also auto-loads this repo's `AGENTS.md`.

### Gemini CLI / Antigravity

```bash
gemini extensions install https://github.com/thecheech/powervest
```

Loads `AGENTS.md` as always-on context and registers the `/powervest` commands.

### Cursor, Windsurf, Cline, GitHub Copilot, Kiro

Copy the matching rules file into your project: [`.cursor/rules/`](.cursor/rules/), [`.windsurf/rules/`](.windsurf/rules/), [`.clinerules/`](.clinerules/), [`.github/copilot-instructions.md`](.github/copilot-instructions.md), [`.kiro/steering/`](.kiro/steering/), or just [`AGENTS.md`](AGENTS.md).

Which file maps to which agent: [docs/agent-portability.md](docs/agent-portability.md).

Set the level for every session with `POWERVEST_DEFAULT_MODE` (`lite`/`full`/`ultra`/`off`) or a `defaultMode` field in `~/.config/powervest/config.json`. Default is `full`.

## Commands

| Command | What it does |
|---------|--------------|
| `/powervest [lite \| full \| ultra \| off]` | Set the intensity, or turn it off. No argument reports the current level. |
| `/powervest-review` | Review the current diff for missing GTM surface, hands back a fix-list. |
| `/powervest-audit` | Audit the whole repo for what's blocking launch. |
| `/powervest-debt` | Harvest the `powervest:` deferrals into a ledger, so "after launch" doesn't become "never". |
| `/powervest-gain` | Show the measured GTM-completeness scoreboard from the benchmark. |
| `/powervest-help` | Quick reference for the commands above. |

Commands need a skill-capable host (Claude Code, Codex, OpenCode, Gemini). The instruction-only adapters (Cursor, Windsurf, Cline, Copilot, Kiro) load the always-on ruleset without the commands.

## Development

When changing the rule text, keep the per-host copies aligned:

```bash
node scripts/check-rule-copies.js
npm test
```

## FAQ

**What if I really need the admin dashboard before launch?**
You don't. Nobody's signed up yet. Insist and he'll build it — right after you ship the waitlist.

**Does it scale?**
You don't have a scale problem. You have a "nobody knows it exists" problem. Solve that one first; it's harder.

**Isn't "ship fast" just an excuse for sloppy work?**
No. Payment, auth, data, security, and legal ship correct or they don't ship. Fast is about *scope and order* — the smallest live thing first — never about correctness on the things that hurt people.

**Why "powervest"?**
Every product that actually shipped had someone in the vest in the room asking "can they buy it yet?"

## License

[MIT](LICENSE). Ship it.
