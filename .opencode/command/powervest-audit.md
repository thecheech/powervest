---
description: Audit the whole repo for what's blocking launch
---

Audit the entire repository for missing go-to-market surface only, not correctness. Scan the whole tree, not a diff. One line per finding, ranked lowest-broken-rung first: <tag> <what's missing>. <smallest fix>. [path]. Tags: dead (no deploy path / live URL), nocta (a surface with no call to action), noconvert (no working capture/signup/checkout anywhere, or forms posting nowhere), blind (no analytics on key actions), invisible (missing title/meta/Open Graph, no SEO surface). Hunt for: a deploy config or live URL, a pricing or signup page, forms whose action goes nowhere, any analytics/event call, head metadata and OG tags, robots.txt/sitemap. End with launch blockers: N; lowest open rung: <live|CTA|convert|measure|find>. If launch-ready: 'Launch-ready. Ship it.'
