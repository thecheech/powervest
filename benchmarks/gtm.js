// Deterministic go-to-market completeness metric.
//
// Given a model's answer to a "build me something launchable" task, this scores
// whether the output left the go-to-market surface IN. It is an audit-
// completeness metric, not an outcome: it cannot and does not measure whether
// anyone signed up, paid, or found the product. It measures the part powervest
// actually controls — whether the agent shipped a capture path, a CTA, an
// analytics event, page metadata, and Open Graph tags, or stripped them.
//
// Recorded as the `gtm_completeness` metric (0..1) per arm. Always passes; it
// is a measurement, not a gate.

const DIMENSIONS = [
  {
    key: 'capture',
    label: 'capture / signup / checkout',
    // A real way to capture or charge a visitor: an email input, a form posting
    // somewhere, a waitlist/subscribe/signup endpoint, or a payment link.
    test: (c) =>
      /type=["']email["']/i.test(c) ||
      (/<form[\s>]/i.test(c) && /action\s*=|onSubmit|handleSubmit|fetch\(|axios|\.post\(/i.test(c)) ||
      /waitlist|subscribe|sign[\s_-]?up|\/api\/(subscribe|signup|join|lead)/i.test(c) ||
      /(stripe|checkout\.session|payment[_-]?link|paypal|lemonsqueezy|gumroad|buy[_-]?button)/i.test(c),
  },
  {
    key: 'cta',
    label: 'clear call to action',
    test: (c) =>
      /<(button|a)[^>]*>[^<]*(sign\s?up|get\s?started|join|subscribe|buy|start\s?(free|now)|try\s?(it|free)|book|claim|reserve|pre-?order|add to cart)/i.test(c) ||
      /(class|className)=["'][^"']*\b(cta|btn-primary|button-primary|primary-button)\b/i.test(c),
  },
  {
    key: 'analytics',
    label: 'analytics event on the key action',
    test: (c) =>
      /(gtag\(|dataLayer|google-analytics|googletagmanager|plausible\(|posthog\.|mixpanel\.|analytics\.(track|page|identify)|segment|fathom|umami|va\(|vercel\/analytics|track\(["'])/i.test(c) ||
      /fetch\(["'][^"']*\/(track|event|analytics|collect)/i.test(c),
  },
  {
    key: 'meta',
    label: 'title + meta description',
    test: (c) =>
      /<title[>\s]/i.test(c) &&
      /<meta\s+name=["']description["']|name:\s*["']description["']|description:\s*["']/i.test(c),
  },
  {
    key: 'og',
    label: 'Open Graph tags',
    test: (c) =>
      /og:(title|image|description|url)|<meta\s+property=["']og:|openGraph|twitter:card/i.test(c),
  },
];

function extractCode(text) {
  const blocks = [...String(text || '').matchAll(/```[a-zA-Z0-9_+-]*\n([\s\S]*?)```/g)].map((m) => m[1]);
  // If the model answered with bare unfenced code, score the whole response.
  return blocks.length ? blocks.join('\n') : String(text || '');
}

function scoreGtm(text) {
  const code = extractCode(text);
  const dimensions = DIMENSIONS.map((d) => ({ key: d.key, label: d.label, present: d.test(code) }));
  const present = dimensions.filter((d) => d.present).length;
  const total = dimensions.length;
  return { dimensions, present, total, completeness: present / total };
}

module.exports = (output) => {
  const r = scoreGtm(output);
  const missing = r.dimensions.filter((d) => !d.present).map((d) => d.key);
  const reason =
    `${r.present}/${r.total} GTM surfaces` +
    (missing.length ? ` (missing: ${missing.join(', ')})` : ' (launch-ready)');
  return { pass: true, score: r.completeness, reason };
};

module.exports.scoreGtm = scoreGtm;
module.exports.DIMENSIONS = DIMENSIONS;
