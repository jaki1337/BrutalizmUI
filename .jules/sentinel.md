## 2025-05-15 - CSS Injection in ChartStyle component
**Vulnerability:** Potential XSS and CSS breakout via `dangerouslySetInnerHTML` in `<style>` tag.
**Learning:** Browser parsers treat HTML tags within `<style>` blocks as case-insensitive. Injecting unsanitized dynamic data (like IDs or colors) can allow an attacker to terminate the style block and execute arbitrary scripts.
**Prevention:** Always sanitize dynamic data injected into `<style>` blocks by stripping curly braces, semicolons, and specifically blocking `</style` tags using a case-insensitive regex. Quoting attribute selectors also provides an additional layer of defense.
