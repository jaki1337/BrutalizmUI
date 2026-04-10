## 2026-04-10 - CSS Injection in Chart Component
**Vulnerability:** Dynamic CSS generation using `dangerouslySetInnerHTML` without proper sanitization of input properties (`id`, configuration keys, and color values).
**Learning:** Directly interpolating dynamic data into a `<style>` tag creates a CSS injection and XSS vector if inputs are not strictly sanitized. Even "safe" looking IDs or colors can be manipulated to break out of the selector or inject malicious CSS/HTML.
**Prevention:** Always sanitize any data that is used to generate dynamic CSS. Use a whitelist or strict regex to strip characters like `;`, `{`, `}`, `\"`, and `'`, and explicitly block `</style>` tags. Use double-quoted attribute selectors for robustness.
