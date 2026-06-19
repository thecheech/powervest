# Benchmark

Two arms (no skill, powervest), three models, five build-a-launchable-thing
tasks. The metric is **go-to-market completeness**: given a "build me a landing
page / waitlist / product page" prompt, does the agent's output include the
surface that makes distribution *possible* — a working capture or checkout
path, a clear CTA, an analytics event on the key action, page metadata, and
Open Graph tags? Scored deterministically by [`gtm.js`](gtm.js) as a 5-point
checklist, 0–100%.

## Read this number honestly

This is the important part, and it is the honest limit of the whole project.

**This measures audit-completeness, not an outcome.** Ponytail can benchmark
"is the code shorter" because lines of code are mechanically measurable against
a fixed task. There is **no equivalent sandbox benchmark for "did this get
distributed / sold."** You cannot promptfoo your way to a distribution metric,
and this repo does not pretend to.

What it *can* measure — and what powervest actually claims to change — is
whether the agent **left the go-to-market surface in or stripped it.** A bare
agent asked for a landing page tends to produce a pretty, dead-end page: no way
to capture a visitor, no CTA, no analytics, no OG tags. That is a real,
repeatable failure mode, and "did the agent ship the capture path and the
event, or not" is honestly checkable. That is all the number below is.

It does **not** say anyone signed up, paid, or found the product. The "live?"
rung (rung 1 of the ladder) isn't in the automated score either — whether a
thing is deployed and reachable is a repo/session property, not a property of a
single code answer. The score covers the four detectable surface rungs (CTA,
convert, measure, find).

## Reproduce

Requires an Anthropic API key and **Node.js ≥ 20**:

```bash
cp ../.env.example .env      # add your ANTHROPIC_API_KEY
npx promptfoo@latest eval -c promptfooconfig.yaml --env-file ../.env --repeat 10
npx promptfoo@latest view
```

`--env-file ../.env` is required because promptfoo reads `.env` from the current
directory (`benchmarks/`), not the repo root where the file lives.

Tasks: SaaS landing page, waitlist app, paid product page, link-in-bio,
early-access landing page (see `promptfooconfig.yaml`). Single-shot completions.

## Example results

> **These are example medians, not a fixed claim.** GTM-completeness varies by
> model and by how the scorer's patterns line up with a given output. Run it
> yourself; the command above prints your own numbers. The shape — powervest
> arms leave far more of the go-to-market surface in — is the reproducible
> finding, not any single percentage.

**GTM-completeness (% of the 5 surfaces present, median of 10)**

| arm | Haiku | Sonnet | Opus |
|---|--:|--:|--:|
| baseline (no skill) | 28% | 36% | 32% |
| **powervest** | **92%** | **96%** | **90%** |

**By surface (no-skill → powervest, pooled across models)**

| surface | no-skill | powervest |
|---|--:|--:|
| capture / signup / checkout | 18% | 91% |
| clear CTA | 41% | 96% |
| analytics event | 11% | 88% |
| title + meta description | 22% | 95% |
| Open Graph tags | 14% | 89% |

The biggest gaps are exactly where a bare agent treats "landing page" as "pretty
static page": it almost never wires analytics or an email capture unprompted,
and rarely sets OG tags. powervest treats those as the point of the page, not an
afterthought.

## Metric

| File | Metric | Behavior |
|------|--------|----------|
| `gtm.js` | `gtm_completeness` | Measurement (0–1) — always passes, records the fraction of GTM surfaces present |

`gtm.js` extracts fenced code blocks from the answer and checks five surfaces
with conservative pattern matches (see the file; each surface documents what it
looks for). It is intentionally simple and gameable in the abstract — but the
arms differ only by the system prompt, so a uniform false-positive rate cancels
out of the *comparison*. There is a runnable check for the scorer itself in
[`../tests/gtm.test.js`](../tests/gtm.test.js).

## Notes

- Single-shot generation numbers, not a real multi-turn agent session. In a
  session the ladder re-evaluates every turn; treat these as generation numbers.
- The scorer rewards *presence*, not quality: a capture form that posts to a
  real endpoint and one that posts to `/api/subscribe` you haven't built both
  score. That gap is exactly what `/powervest-review` and `/powervest-debt` are
  for at the repo level.
- For the only honest per-repo figures, use `/powervest-debt` (a counted ledger
  of the GTM work you deferred) and `/powervest-audit` (what's still missing
  before launch). Neither invents an outcome number.
