## 2025-03-20 - CSS Injection Vulnerability Mitigation

**Vulnerability:** A CSS injection vulnerability existed in `src/components/ui/chart.tsx` where chart `id`, `ChartConfig` keys, and color values were directly interpolated into a `<style>` tag via `dangerouslySetInnerHTML`.

**Learning:** Directly interpolating dynamic data into a `<style>` tag creates a CSS injection and XSS vector if the inputs are not strictly sanitized. Even generated IDs can be manipulated if the generation logic is flawed or if user-provided IDs are accepted.

**Prevention:** Always sanitize dynamic content before injecting it into a `<style>` tag. Use a robust sanitization function that strips characters like `{`, `}`, `;`, and `"`, and specifically blocks `</style>` tags to prevent breaking out of the style block. Additionally, use double-quoted attribute selectors in CSS to improve robustness.
