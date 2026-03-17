## 2026-03-17 - CSS Sanitization for Dynamic Styles
**Vulnerability:** CSS and XSS injection via `dangerouslySetInnerHTML` in `<style>` tags.
**Learning:** Even within a `<style>` block, browsers will parse a closing `</style>` tag regardless of where it appears, allowing an attacker to break out of the style context and inject a `<script>` tag. Additionally, characters like `; { } [ ]` can be used to inject malicious CSS rules.
**Prevention:** Always sanitize dynamic values being injected into style blocks. Use a robust `sanitizeCSS` function that strips CSS-breaking characters and case-insensitively removes `</style` patterns.
