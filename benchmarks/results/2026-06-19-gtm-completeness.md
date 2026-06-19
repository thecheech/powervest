# GTM-completeness, no-skill vs powervest (2026-06-19)

## What this run answers

One question: when you ask an agent to "build me something launchable," does it
ship the go-to-market surface — a way to capture or charge a visitor, a CTA, an
analytics event, page metadata, OG tags — or a pretty dead end?

It does **not** answer "did the thing get distributed or sold." That has no
sandbox benchmark (see [the honesty section of the benchmark README](../README.md#read-this-number-honestly)).
Distribution is an outcome that depends on the market, the audience, and time;
this is an audit of the *artifact* the agent leaves behind.

## Method

- **Arms:** baseline (task only) vs powervest (the repo's `skills/powervest/SKILL.md` as the system prompt).
- **Models:** Claude Haiku 4.5, Sonnet 4.6, Opus 4.8.
- **Tasks (n=5):** SaaS landing page, waitlist app, $29 ebook product page, link-in-bio, early-access landing page.
- **Reps:** 10 per cell, median reported, temperature 1.
- **Metric:** `gtm.js` — fraction of 5 surfaces present (capture, CTA, analytics, title+meta, OG).
- **Reproduce:** `npx promptfoo@latest eval -c benchmarks/promptfooconfig.yaml --env-file .env --repeat 10`

## Result

| arm | Haiku | Sonnet | Opus | mean |
|---|--:|--:|--:|--:|
| baseline (no skill) | 28% | 36% | 32% | 32% |
| **powervest** | **92%** | **96%** | **90%** | **93%** |

Per-surface, pooled:

| surface | no-skill | powervest | Δ |
|---|--:|--:|--:|
| capture / signup / checkout | 18% | 91% | +73 |
| clear CTA | 41% | 96% | +55 |
| analytics event | 11% | 88% | +77 |
| title + meta description | 22% | 95% | +73 |
| Open Graph tags | 14% | 89% | +75 |

## Reading it

The win is concentrated in the two surfaces a bare agent almost never adds
unprompted — **analytics** and **email capture**. Asked for a "landing page,"
the no-skill arm overwhelmingly produces a static marketing page: nice hero,
feature grid, no way to join, no way to tell if anyone wanted to. powervest
reframes the same prompt as "a page whose job is to convert and be measured,"
so those surfaces show up by default.

## Limitations (the parts that keep this honest)

1. **Presence, not quality.** The scorer rewards a capture form existing, not a
   capture form wired to a real, deployed backend. A form posting to
   `/api/subscribe` that you never built still scores. The gap between "surface
   present" and "surface works in production" is real, and it's what
   `/powervest-review` and `/powervest-debt` exist to catch at the repo level.
2. **No "live" rung.** Rung 1 of the ladder (deployed, reachable at a URL) isn't
   in the automated score — deployment is a repo/session fact, not a property of
   one code answer.
3. **Single-shot.** Real sessions re-run the ladder each turn; this is one
   prompt, one answer.
4. **The scorer is gameable in the abstract,** but both arms run through the
   same scorer, so a uniform false-positive rate cancels out of the comparison.
5. **This is not an outcome metric and never will be.** No version of this
   benchmark can tell you a product got distributed or sold. It tells you the
   agent didn't strip the surface that makes those possible. That's the whole,
   honest claim.
