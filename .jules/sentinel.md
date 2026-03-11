## 2025-05-14 - CSS Injection in ChartStyle component
**Vulnerability:** CSS injection vulnerability in `ChartStyle` component via `dangerouslySetInnerHTML`.
**Learning:** The component was generating CSS dynamically using `id`, `config` keys, and `color` values without any sanitization. An attacker could potentially inject malicious CSS or even break out of the `<style>` block to perform XSS if they could control these inputs.
**Prevention:** Always sanitize any dynamic input that is used inside `dangerouslySetInnerHTML`, especially when generating CSS or HTML. Use a dedicated sanitization function to remove or escape characters that have special meaning in the target context (e.g., `; { } [ ] \` in CSS).
