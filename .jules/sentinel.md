## 2026-03-16 - CSS/HTML Injection via dangerouslySetInnerHTML in ChartStyle
**Vulnerability:** The `ChartStyle` component was injecting raw string values (ids, keys, and colors) directly into a `<style>` tag using `dangerouslySetInnerHTML`. This allowed an attacker to break out of the CSS context or terminate the `<style>` tag to inject arbitrary HTML/JS.
**Learning:** Even within `<style>` blocks, user-controlled or dynamic input must be sanitized. Browser parsers treat tags within `<style>` blocks as case-insensitive and can be terminated by `</style>` with various whitespace.
**Prevention:** Use a robust sanitization function to strip characters like `; { } [ ] \` and quotes, and specifically block variations of `</style>` (e.g., using `/<\/style/gi`).
