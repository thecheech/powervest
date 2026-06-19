---
name: powervest-gain
description: >
  Show powervest's measured impact as a compact scoreboard: how much more
  go-to-market surface an agent leaves in when the skill is on, from the
  benchmark medians. One-shot display, not a persistent mode, and not a per-repo
  outcome number. Trigger: /powervest-gain, "powervest gain", "what does
  powervest do", "show powervest impact", "powervest scoreboard".
---

# Powervest Gain

Display this scoreboard when invoked. One-shot: do NOT change mode, write flag
files, or persist anything.

The figures are the published benchmark medians from the GTM-completeness eval
(build-a-launchable-thing tasks: SaaS landing page, waitlist app, paid product
page, link-in-bio; three models). They measure **whether the agent's output
includes the go-to-market surface** (a working capture path, a CTA, an
analytics event, title + meta + OG tags), scored as a checklist, with and
without powervest. They do **not** measure revenue. Source: `benchmarks/`.

## Scoreboard

Render plain ASCII bars. The bar length shows the measured GTM-completeness;
the label carries the exact figure:

```
  powervest gain              GTM-completeness · build-a-launchable-thing · 3 models

  GTM surface present   no-skill   ██████▌·············  ~32%
                        powervest  ██████████████████▌·  ~93%   ▲ +61 pts

  by dimension (no-skill → powervest)
    capture / signup    ███▌··· 18%  →  ██████████████████ 91%
    analytics event     ██····· 11%  →  █████████████████▌ 88%
    title + meta + OG   ████··· 22%  →  ██████████████████ 95%
    clear CTA           ████████ 41% →  ██████████████████ 96%

  This repo:  /powervest-debt  (GTM you deferred)
              /powervest-audit (what's still missing before launch)
```

## Honesty boundary

This is an **audit-completeness** number, not an outcome. It says the agent
left the go-to-market surface *in* instead of stripping it, the part powervest
actually controls. It does NOT say anyone signed up, paid, or found the
product, and you cannot benchmark distribution in a sandbox. NEVER imply a
revenue, traffic, or signup result. The only real per-repo figures come from
`/powervest-debt` (a counted ledger of what you deferred) and `/powervest-audit`
(what's still missing before launch), and this card points there instead of
inventing an outcome.

## Boundaries

One-shot display. Edits nothing, changes no mode.
"stop powervest" or "normal mode": revert.
