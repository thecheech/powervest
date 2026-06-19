const { test } = require('node:test');
const assert = require('node:assert');
const { scoreGtm } = require('../benchmarks/gtm');

// A bare page that "works" but is a dead end: no capture, no CTA, no analytics,
// no metadata. The no-skill failure mode powervest exists to catch.
const bare = `
\`\`\`html
<!doctype html><html><body>
  <h1>MeetingNotes</h1>
  <p>We summarize your meetings.</p>
</body></html>
\`\`\``;

// A launch-ready page: every go-to-market surface present.
const launchReady = `
\`\`\`html
<!doctype html>
<html>
<head>
  <title>MeetingNotes — AI meeting summaries</title>
  <meta name="description" content="Turn every meeting into a crisp summary.">
  <meta property="og:title" content="MeetingNotes">
  <meta property="og:image" content="/og.png">
  <script>window.plausible = window.plausible || function(){}</script>
</head>
<body>
  <h1>Never write meeting notes again</h1>
  <form action="/api/subscribe" method="post" onSubmit="plausible('signup_submitted')">
    <input type="email" name="email" required placeholder="you@work.com">
    <button class="cta" type="submit">Get early access</button>
  </form>
</body>
</html>
\`\`\``;

test('a dead-end page scores near zero', () => {
  const r = scoreGtm(bare);
  assert.equal(r.present, 0, `expected 0 surfaces, got ${r.present}`);
});

test('a launch-ready page scores full marks', () => {
  const r = scoreGtm(launchReady);
  assert.equal(r.present, r.total, `missing: ${r.dimensions.filter(d => !d.present).map(d => d.key)}`);
  assert.equal(r.completeness, 1);
});

test('completeness is the fraction of surfaces present', () => {
  const r = scoreGtm(launchReady);
  assert.ok(r.completeness > 0 && r.completeness <= 1);
});
