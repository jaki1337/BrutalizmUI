## 2025-05-22 - [CSS Injection in Chart Component]
**Vulnerability:** User-controlled strings (id, key, color) were injected directly into a `<style>` block using `dangerouslySetInnerHTML`.
**Learning:** Browser parsers treat HTML tags within `<style>` blocks as case-insensitive, meaning `</style>` can be used to break out of the style context and inject arbitrary HTML/JS.
**Prevention:** Always sanitize any dynamic content injected into `<style>` blocks by stripping characters that break CSS context (`; { } [ ] \\`) and explicitly removing `</style` tags using a case-insensitive regex.
