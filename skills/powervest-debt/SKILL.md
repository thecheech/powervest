---
name: powervest-debt
description: >
  Harvest every `powervest:` comment in the codebase into a go-to-market ledger,
  so the launch work you deferred ("ship now, add Stripe after the first ten
  signups") gets tracked instead of rotting into "never". Use when the user says
  "powervest debt", "/powervest-debt", "what did I defer before launch", "list
  the launch TODOs", "GTM ledger", or "what was I going to add after shipping".
  One-shot report, changes nothing.
---

Every deliberately deferred go-to-market item is marked with a `powervest:`
comment naming what was skipped and, ideally, the trigger to revisit it. This
collects them into one ledger so "ship now, do it after launch" can't quietly
become "never".

## Scan

Grep the repo for comment markers, skipping `node_modules`, `.git`, and build
output:

`grep -rnE '(#|//|<!--) ?powervest:' .`  (add other comment prefixes your stack uses)

Each hit is one ledger row. The comment prefix keeps prose that merely mentions
the convention out of the ledger.

## Output

One row per marker, grouped by file:

`<file>:<line>, <what was deferred>. trigger: <when to revisit>. age: <how long deferred>.`

The convention is `powervest: <what>, <trigger>`, so pull both straight from the
comment. Add `git blame -L<line>,<line>` for the age and owner, a GTM item
deferred 11 days ago that said "add Stripe after the first 10 signups" is
exactly the one to surface.

Flag the rot risk: any `powervest:` comment that names no trigger gets a
`no-trigger` tag, those are the deferrals that silently become permanent.

End with `<N> deferred GTM items, <M> with no trigger, oldest <D> days.`
Nothing found: `No powervest: debt. Clean ledger.`

## Boundaries

Reads and reports only, changes nothing. To persist it, ask and it writes the
ledger to a file (e.g. `POWERVEST-DEBT.md`). One-shot. "stop powervest-debt" or
"normal mode" to revert.
