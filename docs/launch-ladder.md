# The launch ladder

Powervest's whole behavior is one ordering rule: **before you polish or add
anything, fix the lowest rung that's missing.** Most over-building is working on
rung 6 while rung 3 is still broken — restyling a hero on a page nobody can join.

| Rung | Question | What "missing" looks like | The lazy fix |
|---|---|---|---|
| 1 | **Is it live?** | Runs on localhost only; no deploy; no URL a stranger can open. | Deploy the smallest version (a static host, a single serverless function). |
| 2 | **Can a visitor act?** | A page with no obvious next step — a brochure, not a product. | One clear primary CTA per surface. |
| 3 | **Can a visitor convert?** | A "Join"/"Buy" button wired to nothing; a form that `alert()`s. | An email capture posting to a real list, or a hosted checkout link. |
| 4 | **Can you tell if anyone did?** | The key action fires no event; you're launching blind. | One analytics event on signup/purchase/submit. |
| 5 | **Can a visitor find and share it?** | No `<title>`, no meta description, no OG tags — a grey box in Slack, invisible to search. | Set title + meta + Open Graph in `<head>`. |
| 6 | **Polish.** | — | Redesign, refactor, scale — *after* 1–5 hold. |

## Why an ordering rule and not a checklist

A checklist says "do all of these." The ladder says "do them *in this order*,
and stop obsessing over the top until the bottom holds." That ordering is the
whole value: it's what stops an agent (or you) from spending the afternoon on
animations for a page that captures nothing.

## What the ladder will not skip

Speed is about *scope and order*, never about correctness on the things that
hurt real users or you:

- **Payment correctness** — never charge the wrong amount or the wrong card.
- **Auth and access control** — never expose data to the wrong user.
- **Data loss / leaks** — never drop or expose the email list you just captured.
- **Security** — the usual trust-boundary basics.
- **Legal copy a launch needs** — privacy policy, terms, consent where required.

These ship correct or they don't ship. "Move fast" stops exactly here.

## Deferring, honestly

When you skip go-to-market work on purpose, mark it so it doesn't rot:

```js
// powervest: no email verification yet, add after the first 10 signups
```

`/powervest-debt` harvests every one of these into a ledger with its trigger and
age, so "we'll add Stripe after launch" can't quietly become "it's been 11 days
and there's still no way to pay."
