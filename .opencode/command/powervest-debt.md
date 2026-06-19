---
description: Harvest powervest: comments into a tracked go-to-market ledger
---

Harvest every `powervest:` comment in this repository into a go-to-market ledger so deferred launch work does not rot into 'never'. Grep the whole tree for comment markers (grep -rnE '(#|//|<!--) ?powervest:' ., skipping node_modules/.git/build output). One row per marker, grouped by file: <file>:<line> — <what was deferred>. trigger: <when to revisit>. age: <how long deferred via git blame>. Tag any marker that names no trigger as no-trigger; those silently become permanent. End with the count of deferred GTM items, how many lack a trigger, and the oldest age in days. If none: 'No powervest: debt. Clean ledger.' Report only, change nothing.
