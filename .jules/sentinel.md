## 2025-05-15 - CSS Injection Vulnerability in Chart Component
**Vulnerability:** The `ChartStyle` component used `dangerouslySetInnerHTML` to inject a `<style>` block containing CSS variables derived from user-provided `ChartConfig`. Without sanitization, a malicious configuration could inject arbitrary CSS or even break out of the `<style>` tag to execute XSS.
**Learning:** Using `dangerouslySetInnerHTML` with dynamic data, even for CSS, is a significant injection vector. CSS-in-JS patterns that generate style tags at runtime must strictly sanitize all dynamic inputs.
**Prevention:** Always sanitize dynamic values before injecting them into a style block. A dedicated `sanitizeCSS` utility should be used to strip characters like `{`, `}`, `<`, `>`, `;`, `"`, `'`, and `\`.
