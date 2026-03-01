## 2026-03-01 - CSS Injection in ChartStyle Component
**Vulnerability:** Dynamic CSS generation using `dangerouslySetInnerHTML` without sanitizing user-provided `id`, `key`, and `color` values.
**Learning:** Shared UI components (like those from Shadcn) may use `dangerouslySetInnerHTML` to inject dynamic styles for theme support. While the source of these values is often static config, they can be manipulated if the config is partially derived from user input or if the component is used in a context where props are not fully trusted.
**Prevention:** Always sanitize dynamic strings before injecting them into a `<style>` tag. Specifically, remove or escape characters that can break out of CSS declarations (`;`, `}`), attribute selectors (`]`, `"`), or the `<style>` tag itself (`</style`).
