---
name: powervest-audit
description: >
  Whole-repo audit for missing go-to-market surface. Like powervest-review, but
  scans the entire project instead of a diff: a ranked list of what stands
  between this repo and a real, paying, measurable user. Use when the user says
  "audit this for launch", "is my repo launch-ready", "what's stopping me from
  shipping", "GTM audit", "powervest-audit", or "/powervest-audit". One-shot
  report, does not apply fixes.
---

powervest-review, repo-wide. Scan the whole tree instead of a diff. Rank
findings by the lowest broken rung first, the thing that blocks launch most.

## Tags

Same as powervest-review:

- `dead:` not reachable by a stranger, no deploy path / live URL.
- `nocta:` a surface with no obvious next step.
- `noconvert:` no working capture / signup / checkout anywhere, or forms that post nowhere.
- `blind:` no analytics on the key actions, no way to tell if anyone converted.
- `invisible:` missing `<title>` / meta description / Open Graph tags, no SEO surface.

## Hunt

A deploy config or live URL (or the absence of one), a pricing or signup page
(or the absence of one), forms whose action goes nowhere, any analytics or
event call at all, `<head>` metadata and OG tags, a robots.txt / sitemap, a way
for a stranger to give you money or their email.

## Output

One line per finding, ranked lowest-rung-first: `<tag> <what's missing>.
<smallest fix>. [path]`. End with `launch blockers: <N>; lowest open rung:
<live|CTA|convert|measure|find>.` Launch-ready: `Launch-ready. Ship it.`

## Boundaries

Scope: go-to-market surface only. Correctness, security, and payment bugs route
to a normal review. Lists findings, applies nothing. One-shot.
"stop powervest-audit" or "normal mode" to revert.
