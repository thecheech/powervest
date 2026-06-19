# Examples

The same build task, answered by the same model with no skill (`## Without
Powervest`) and with powervest (`## With Powervest`), so you can see what the
skill changes: not prettier code, but a page a stranger can actually join, pay,
or be measured on.

The pattern is always the same. Without the skill, the agent ships a handsome
dead end. With it, the same page grows a capture path, one CTA, an analytics
event, and the metadata that stops the link from being a grey box in Slack.

| Example | Without (GTM surfaces) | With (GTM surfaces) |
|---|--:|--:|
| [SaaS landing page](landing-page.md) | 1 / 5 | 5 / 5 |
| [Waitlist app](waitlist.md) | 2 / 5 | 5 / 5 |
| [Paid product page](product-page.md) | 1 / 5 | 5 / 5 |

Surfaces scored: capture/signup/checkout, clear CTA, analytics event, title +
meta description, Open Graph tags. The scorer is [`../benchmarks/gtm.js`](../benchmarks/gtm.js);
reproduce the runs with `npx promptfoo@latest eval -c benchmarks/promptfooconfig.yaml`.

These are illustrative of the failure mode and the fix; your model's exact
output will vary.
