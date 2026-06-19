---
name: powervest-review
description: >
  Code review focused exclusively on missing go-to-market surface. Finds what a
  diff needs before it can earn or measure a real user: no email capture, no
  CTA, a form that posts nowhere, no analytics event on the key action, missing
  title / meta / Open Graph tags, no deploy path. One line per finding:
  location, what's missing, the smallest fix. Use when the user says "review for
  GTM", "is this launch-ready", "what's missing before I ship", "powervest
  review", or invokes /powervest-review. Complements correctness review, this
  one only hunts the gap between "works" and "can be sold".
---

Review diffs for missing go-to-market surface, not correctness. The question is
not "is it right" but "can a real visitor act, and would you know if they did".
One line per finding: location, what's missing, the smallest fix.

## Format

`L<line>: <tag> <what's missing>. <smallest fix>.`, or `<file>:L<line>: ...`
for multi-file diffs.

Tags:

- `dead:` not reachable by a stranger, no deploy/route/URL. The fix names the smallest way to make it live.
- `nocta:` no obvious next step on the surface. Name the one CTA it needs.
- `noconvert:` no working capture / signup / checkout, or a form that posts nowhere. Wire it to a real endpoint or list.
- `blind:` the key action (signup, purchase, submit) fires no analytics event. Add one event.
- `invisible:` missing `<title>`, meta description, or Open Graph tags. Add them.

## Examples

❌ "Have you considered whether this landing page might benefit from some form
of user-acquisition instrumentation at this stage of the funnel?"

✅ `L20-34: noconvert: hero CTA is a dead <button>. Point it at a waitlist form that POSTs to /api/subscribe.`

✅ `L4: invisible: no og:title/og:image. Paste-into-Slack shows a grey box. Add <meta property="og:*"> in <head>.`

✅ `index.html:L1: blind: signup submit fires no event. Add one analytics call ('signup_submitted') in the submit handler.`

✅ `L52: nocta: pricing section lists tiers with no buy/start button. Add one primary CTA per tier.`

✅ `app.tsx:L8: dead: built, never routed or deployed. Add the route and a deploy step before polishing it.`

## Scoring

End with the only metric that matters: `launch-ready: <N>/5 rungs (live, CTA,
convert, measure, find).`

If every rung is covered, say `Launch-ready. Ship it.` and stop.

## Boundaries

Scope: go-to-market surface only. Correctness, security, and payment bugs are
out of scope here, route them to a normal review (powervest never says "ship
the broken checkout"). Lists findings, applies nothing.
"stop powervest-review" or "normal mode": revert to verbose review style.
