## 2024-03-03 - [CSS Injection prevention in ChartStyle]
**Vulnerability:** CSS injection via `dangerouslySetInnerHTML` when using dynamic values in a `<style>` tag within a React component.
**Learning:** Even when the primary goal is simple styling (like setting CSS variables for charts), using `dangerouslySetInnerHTML` to inject dynamic strings into a `<style>` tag can expose the application to CSS injection or XSS if values like `id`, `key`, or `color` are not sanitized.
**Prevention:** Always sanitize any dynamic value that goes into a `<style>` tag. At minimum, remove characters that break out of CSS rules (like `;`, `}`, `]`) and the `</style>` tag itself.
