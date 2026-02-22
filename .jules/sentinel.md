## 2025-05-15 - CSS Injection in Chart Components
**Vulnerability:** Use of `dangerouslySetInnerHTML` to inject dynamic styles into a `<style>` tag without sanitizing inputs (`id`, `config` keys).
**Learning:** Even if a component is intended for trusted developer use, dynamic style injection via `dangerouslySetInnerHTML` can be exploited if any of the inputs are influenced by external data.
**Prevention:** Always sanitize any strings that will be injected into a `<style>` tag or any HTML-rendering property. Use strict alphanumeric allow-lists for identifiers and escape/sanitize values.
