## 2026-03-04 - CSS Injection in ChartStyle Component
**Vulnerability:** The `ChartStyle` component used `dangerouslySetInnerHTML` to inject a `<style>` tag with unsanitized values from `id`, `config` keys, and `color` values. This could allow an attacker to break out of the CSS rules or the `<style>` tag itself.
**Learning:** Raw string injection into `<style>` blocks via `dangerouslySetInnerHTML` is a high-risk pattern. Malicious inputs containing characters like `}`, `;`, or `</style>` can compromise the page's integrity.
**Prevention:** Implement a robust `sanitize` function for any dynamic content being placed in a `<style>` tag, removing characters that allow for CSS breakout and escaping quotes used in attribute selectors.
