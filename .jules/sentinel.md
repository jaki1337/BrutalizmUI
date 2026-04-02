## 2025-05-15 - CSS Injection Mitigation in Chart Component
**Vulnerability:** CSS injection and potential XSS through unquoted and unsanitized dynamic values in a `<style>` tag injected via `dangerouslySetInnerHTML`.
**Learning:** Directly interpolating chart IDs and color values into a CSS string without sanitization allows an attacker to break out of the style rule or the style tag itself. Even in static sites, if these values can be influenced by users (e.g., via URL parameters or CMS data), they represent a security risk.
**Prevention:** Always sanitize dynamic values before injecting them into CSS. Use a whitelist or strict blacklist (removing `{`, `}`, `;`, `"`, `'`). Additionally, quote attribute selectors in CSS (e.g., `[data-chart="..."]`) to prevent syntax-based breakout.
