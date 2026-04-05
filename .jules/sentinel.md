## 2025-05-14 - CSS Injection via dangerouslySetInnerHTML in ChartStyle
**Vulnerability:** Directly interpolating dynamic data (IDs, keys, colors) into a `<style>` tag via `dangerouslySetInnerHTML` created a CSS injection vector.
**Learning:** Even internal component IDs or configuration values can become injection points if they are not strictly sanitized before being placed in a sensitive context like a style tag.
**Prevention:** Always sanitize dynamic inputs used in `dangerouslySetInnerHTML`. Use a utility like `sanitizeCSS` to strip structural characters (`;`, `{`, `}`, `"`) and block tag closures ( `</style>`).
