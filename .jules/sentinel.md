## 2025-03-31 - CSS Injection Prevention in Charts
**Vulnerability:** The Chart component was using `dangerouslySetInnerHTML` to inject user-provided `id` and `config` (specifically color values) directly into a `<style>` tag.
**Learning:** Injecting unsanitized props into a `<style>` tag can allow an attacker to break out of the CSS rule using `}` and inject arbitrary CSS or even escape the tag using `</style>`.
**Prevention:** Always sanitize any values injected into a `<style>` tag. Use a utility to strip characters like `{`, `}`, `;`, `"`, `'` and the string `</style>`. Additionally, wrap attribute selectors in quotes for better robustness.
