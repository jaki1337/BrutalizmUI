## 2026-03-12 - CSS Injection in Dynamic Style Blocks

**Vulnerability:** XSS and CSS injection via dynamic `<style>` blocks using `dangerouslySetInnerHTML`.
**Learning:** When using `dangerouslySetInnerHTML` to inject CSS, simple character stripping is insufficient if it doesn't account for case-insensitive HTML tags (e.g., `</STYLE>`) or quote breakout in attribute selectors. Browser parsers treat HTML tags as case-insensitive, but regex defaults to case-sensitive. Additionally, variations like `</style >` can terminate a block, necessitating broader matching like `<\/style`.
**Prevention:** Use the `i` flag in regex for HTML tag sanitization and match the start of the tag broadly (e.g., `/<\/style/gi`). Move sanitization logic outside of the component render cycle to prevent re-declaration and ensure consistent application. Prefer stripping quotes entirely over HTML-encoding them when the target context is CSS.
