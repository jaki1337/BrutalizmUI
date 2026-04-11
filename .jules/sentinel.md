## 2025-05-21 - CSS Injection in Chart Component
**Vulnerability:** CSS injection in `src/components/ui/chart.tsx` via `dangerouslySetInnerHTML` in a `<style>` tag.
**Learning:** Directly interpolating dynamic data (component IDs, config keys, and color values) into a `<style>` tag creates a CSS injection and potentially an XSS vector if these inputs are not strictly sanitized. Blacklisting specific tags like `</style>` is insufficient; stripping structural characters like `<` and `>` is more robust.
**Prevention:** Use a sanitization utility to strip characters that break out of CSS contexts or HTML tags (like `{`, `}`, `<`, `>`, `;`, `"`, and `'`). Additionally, ensure development artifacts like logs are not committed to the repository.
