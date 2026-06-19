---
description: Review changes for missing go-to-market surface before launch
---

Review the current code changes for missing go-to-market surface only, not correctness. The question is whether a real visitor can act and whether you would know if they did. One line per finding: L<line>: <tag> <what's missing>. <smallest fix>. Tags: dead (not reachable by a stranger / no deploy or route), nocta (no obvious call to action), noconvert (no working capture/signup/checkout, or a form that posts nowhere), blind (key action fires no analytics event), invisible (missing title, meta description, or Open Graph tags). End with launch-ready: N/5 rungs (live, CTA, convert, measure, find). If every rung is covered: 'Launch-ready. Ship it.' Never tell the user to ship a broken checkout or leak data; route correctness and security bugs to a normal review.
