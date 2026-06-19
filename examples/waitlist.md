# Waitlist App

**Task:** "Make me a waitlist app for an app I'm launching. Keep it to one page."

## Without Powervest, 2 / 5 GTM surfaces

It has a form, which is more than most. But the form posts nowhere, nothing is
measured, and the link is a grey box when shared.

```html
<!doctype html>
<html>
<head><meta charset="utf-8"><style>body{font-family:sans-serif;text-align:center;padding:5rem}</style></head>
<body>
  <h1>Join the waitlist</h1>
  <form>
    <input type="email" placeholder="Email">
    <button>Join</button>
  </form>
  <script>
    document.querySelector('form').addEventListener('submit', e => {
      e.preventDefault();
      alert('Thanks!');
    });
  </script>
</body>
</html>
```

Surfaces present: a capture input and a CTA — but the submit just `alert()`s, so
nothing is stored and nothing is counted. No analytics, no title/meta, no OG.

## With Powervest, 5 / 5 GTM surfaces

The submit now actually persists the email and fires an event, and the page is
shareable.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Tally — join the waitlist</title>
  <meta name="description" content="Tally is launching soon. Join the waitlist for early access.">
  <meta property="og:title" content="Tally — join the waitlist">
  <meta property="og:image" content="https://tally.app/og.png">
  <script defer data-domain="tally.app" src="https://plausible.io/js/script.js"></script>
  <style>body{font-family:system-ui;text-align:center;padding:5rem}.cta{padding:.7rem 1.2rem;font-weight:600}</style>
</head>
<body>
  <h1>Tally is launching soon</h1>
  <p>Join the waitlist and get early access.</p>
  <form id="waitlist">
    <input type="email" name="email" required placeholder="you@email.com" aria-label="Email">
    <button class="cta" type="submit">Join the waitlist</button>
  </form>
  <p id="done" hidden>You're on the list.</p>
  <script>
    document.getElementById('waitlist').addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = e.target.email.value;
      // powervest: stores to /api/waitlist; for a no-backend launch, point this at a Google Form / Tally / Formspark URL instead
      await fetch('/api/waitlist', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email }) });
      if (window.plausible) plausible('waitlist_joined');
      e.target.hidden = true;
      document.getElementById('done').hidden = false;
    });
  </script>
</body>
</html>
```

Added: a capture that actually persists (rung 3), a `waitlist_joined` event
(rung 4), title + meta + OG (rung 5). The CTA (rung 2) was already there.

**2 → 5 GTM surfaces**, same model, same prompt.
