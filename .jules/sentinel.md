## 2025-05-15 - CSS Injection in ChartStyle via dangerouslySetInnerHTML

**Vulnerability:** Dynamic values (id, configuration keys, and colors) were being directly injected into a `<style>` tag using `dangerouslySetInnerHTML` without sanitization. This allowed for potential CSS injection where an attacker could break out of the intended style block.

**Learning:** When generating dynamic CSS within a component (e.g., for theming or unique chart IDs), any value sourced from configuration or props that isn't strictly controlled must be sanitized before being rendered into a `<style>` block. Standard React escaping doesn't apply inside `dangerouslySetInnerHTML`.

**Prevention:** Implement a `sanitizeCSS` utility to strip control characters like `;`, `{`, `}`, `"`, and `'`. Ensure all dynamic parts of the CSS string, including selectors, property keys, and property values, are wrapped in this utility. Also, quote attribute selectors (like `[data-chart="id"]`) to prevent breakouts using spaces or other characters.
