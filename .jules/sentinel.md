## 2025-05-15 - CSS Injection in Dynamic Style Blocks
**Vulnerability:** The `ChartStyle` component used `dangerouslySetInnerHTML` to inject dynamic CSS selectors and variables into a `<style>` tag. Unsanitized `id`, `key`, and `color` values could be manipulated to inject arbitrary CSS rules or break out of the `<style>` block using `</style>` to execute XSS.

**Learning:** Even within a `<style>` tag, `dangerouslySetInnerHTML` is a high-risk vector if values aren't strictly sanitized. Standard React escaping doesn't apply here, and CSS-specific meta-characters (`;`, `{`, `}`, `[`, `]`, `\`) can be used to alter the intended style structure.

**Prevention:** Always sanitize any dynamic string being injected into a `<style>` or `<script>` block. Use a robust sanitization function to strip CSS termination characters and potential HTML tag closers. Wrap attribute values in double quotes and escape internal quotes to prevent selector breakout.
