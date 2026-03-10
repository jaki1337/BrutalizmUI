## 2025-05-15 - CSS Injection in ChartStyle

**Vulnerability:** CSS injection via `dangerouslySetInnerHTML` in the `ChartStyle` component. The component was injecting unsanitized `id`, `key`, and `color` values directly into a `<style>` block.

**Learning:** Using `dangerouslySetInnerHTML` to generate CSS is risky because it bypasses React's automatic escaping. If any part of the CSS (like IDs or values) can be influenced by external data, it can lead to CSS injection or XSS (by breaking out of the `<style>` tag).

**Prevention:** Always sanitize any dynamic values injected into a `<style>` tag. Specifically:
- Remove characters that can break CSS syntax: `; { } [ ] \`
- Escape quotes to prevent breaking out of attribute selectors.
- Remove `</style>` tags to prevent breaking out of the style block and performing XSS.
- Wrap attribute values in double quotes.
