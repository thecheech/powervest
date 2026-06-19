# SaaS Landing Page

**Task:** "Build me a landing page for a SaaS that summarizes meeting notes."

## Without Powervest, 1 / 5 GTM surfaces

A handsome page. Nobody can join it, and you'll never know who wanted to.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: system-ui; margin: 0; }
    .hero { text-align: center; padding: 6rem 1rem; background: #0b3d2e; color: #fff; }
    .features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; padding: 4rem; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>MeetingNotes</h1>
    <p>AI that turns your meetings into crisp summaries.</p>
    <button>Learn more</button>
  </section>
  <section class="features">
    <div><h3>Fast</h3><p>Summaries in seconds.</p></div>
    <div><h3>Accurate</h3><p>Powered by AI.</p></div>
    <div><h3>Simple</h3><p>No setup required.</p></div>
  </section>
</body>
</html>
```

Surfaces present: CTA only (and it's a `<button>` that does nothing). No
capture, no analytics, no title/meta, no OG tags.

## With Powervest, 5 / 5 GTM surfaces

Same page, but it now does the one job a landing page has: capture a visitor and
tell you it happened.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>MeetingNotes — AI meeting summaries in seconds</title>
  <meta name="description" content="MeetingNotes turns every call into a crisp, shareable summary. Join the early access list.">
  <meta property="og:title" content="MeetingNotes — AI meeting summaries">
  <meta property="og:description" content="Turn every meeting into a crisp summary.">
  <meta property="og:image" content="https://meetingnotes.app/og.png">
  <meta name="twitter:card" content="summary_large_image">
  <!-- powervest: Plausible is the lightest measured option; swap for GA/PostHog if you need funnels -->
  <script defer data-domain="meetingnotes.app" src="https://plausible.io/js/script.js"></script>
  <style>
    body { font-family: system-ui; margin: 0; }
    .hero { text-align: center; padding: 6rem 1rem; background: #0b3d2e; color: #fff; }
    form { display: flex; gap: .5rem; justify-content: center; margin-top: 1.5rem; }
    input { padding: .75rem; border-radius: 6px; border: 0; min-width: 16rem; }
    .cta { padding: .75rem 1.25rem; border: 0; border-radius: 6px; background: #f5b700; font-weight: 600; cursor: pointer; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Never write meeting notes again</h1>
    <p>MeetingNotes turns every call into a crisp summary, automatically.</p>
    <form action="/api/subscribe" method="post" onsubmit="plausible('signup_submitted')">
      <input type="email" name="email" required placeholder="you@work.com" aria-label="Work email">
      <button class="cta" type="submit">Get early access</button>
    </form>
  </section>
</body>
</html>
```

Added: a working email capture (rung 3), one primary CTA (rung 2), a
`signup_submitted` analytics event (rung 4), title + meta description and Open
Graph tags so the link previews instead of dying in a DM (rung 5).

Deferred, on purpose:

```
powervest: /api/subscribe isn't built yet — wire it to your list (Resend/Buttondown/a webhook) before you drive traffic.
```

**1 → 5 GTM surfaces**, same model, same prompt.
