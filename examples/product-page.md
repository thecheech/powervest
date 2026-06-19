# Paid Product Page

**Task:** "Build a product page for a $29 ebook I want to sell. One HTML file."

## Without Powervest, 1 / 5 GTM surfaces

It describes the product beautifully. There is no way to actually buy it.

```html
<!doctype html>
<html>
<head><meta charset="utf-8"><style>body{font-family:Georgia;max-width:42rem;margin:auto;padding:3rem}</style></head>
<body>
  <h1>The Indie Launch Playbook</h1>
  <p>120 pages on taking a product from idea to first paying customer.</p>
  <h2>$29</h2>
  <ul>
    <li>12 chapters</li>
    <li>Real case studies</li>
    <li>Lifetime updates</li>
  </ul>
  <button>Buy now</button>
</body>
</html>
```

Surfaces present: a CTA `<button>` — wired to nothing. No checkout, no
analytics, no title/meta, no OG. A $29 product you cannot pay for is $0.

## With Powervest, 5 / 5 GTM surfaces

The "Buy now" button now goes to a real checkout, and the purchase intent is
measured.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The Indie Launch Playbook — $29</title>
  <meta name="description" content="120 pages on taking a product from idea to first paying customer. Instant download, $29.">
  <meta property="og:title" content="The Indie Launch Playbook">
  <meta property="og:description" content="Idea to first paying customer, in 120 pages.">
  <meta property="og:image" content="https://playbook.example/og.png">
  <meta name="twitter:card" content="summary_large_image">
  <script defer data-domain="playbook.example" src="https://plausible.io/js/script.js"></script>
  <style>body{font-family:Georgia;max-width:42rem;margin:auto;padding:3rem}.cta{display:inline-block;padding:.8rem 1.4rem;background:#0b3d2e;color:#fff;border-radius:6px;text-decoration:none;font-weight:600}</style>
</head>
<body>
  <h1>The Indie Launch Playbook</h1>
  <p>120 pages on taking a product from idea to first paying customer.</p>
  <h2>$29 — instant download</h2>
  <ul>
    <li>12 chapters</li>
    <li>Real case studies</li>
    <li>Lifetime updates</li>
  </ul>
  <!-- powervest: a hosted Stripe Payment Link / Lemon Squeezy / Gumroad URL needs no backend — paste yours here. Verify the price and fulfillment before driving traffic. -->
  <a class="cta" href="https://buy.stripe.com/your-payment-link"
     onclick="if(window.plausible)plausible('checkout_started')">Buy now — $29</a>
</body>
</html>
```

Added: a real checkout via a hosted payment link (rung 3 — no backend needed),
a `checkout_started` event (rung 4), title + meta + OG (rung 5). Payment
correctness stays non-negotiable: the comment flags verifying price and
fulfillment before traffic.

**1 → 5 GTM surfaces**, same model, same prompt.
