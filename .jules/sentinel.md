# Sentinel Security Journal

## 2025-05-14 - CSS Injection Sanitization in React Style Blocks
**Vulnerability:** Dynamic values (IDs, colors, keys) injected into a `<style>` block via `dangerouslySetInnerHTML` could allow an attacker to break out of the CSS context and inject arbitrary styles or XSS.
**Learning:** Browser parsers are forgiving with CSS. Characters like `;`, `{`, `}`, and `\` can be used to terminate the current rule and start new ones. Furthermore, if the block isn't sanitized for `</style>` tags, an attacker can terminate the style block entirely and inject a `<script>` tag.
**Prevention:** Always use a sanitization utility when injecting dynamic content into style blocks. Strip structural CSS characters and quotes, and use a case-insensitive regex to remove potential `</style` tags to ensure the style block cannot be prematurely closed.
