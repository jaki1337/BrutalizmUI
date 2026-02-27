## 2025-05-14 - CSS Injection and XSS via dynamic <style> tags

**Vulnerability:** Dynamic CSS generation using `dangerouslySetInnerHTML` in the `ChartStyle` component was susceptible to CSS injection and Cross-Site Scripting (XSS). An attacker could inject a closing `</style>` tag or break out of the attribute selector (e.g., `[data-chart="..."]`) by providing malicious IDs or configuration keys/colors.

**Learning:** When generating CSS dynamically in React, especially within a `<style>` tag, any value that is not strictly validated must be sanitized. Standard character escaping for HTML is not sufficient for CSS selectors or property values. Furthermore, since `dangerouslySetInnerHTML` bypasses React's escaping, explicit sanitization against tag breakouts (like `</style>`) is required.

**Prevention:**
1. Sanitize all identifiers used in CSS selectors (e.g., wrap in quotes and escape internal quotes).
2. Sanitize property keys and values by stripping characters that can break out of a declaration (`{`, `}`, `;`).
3. Explicitly remove or sanitize `</style` (case-insensitive) from any string being injected into a style tag.
4. Favor strictly typed and validated inputs for configuration that affects styling.
