## 2025-05-14 - Fix CSS injection vulnerability in ChartStyle

**Vulnerability:** The `ChartStyle` component used `dangerouslySetInnerHTML` to inject dynamic CSS variables derived from `config` keys and colors. This allowed potential CSS injection or XSS if these values were user-controlled, as they could break out of the CSS rules or even the `<style>` tag itself.

**Learning:** When sanitizing dynamic strings for use in a `<style>` tag, it's crucial to prevent breakout of both the CSS syntax (e.g., using `}`, `;`, `]`) and the HTML tag itself (e.g., `</style`). Using case-insensitive global regex replacements (e.g., `/<\/style/gi`) is necessary for hazardous sequences like `</style`.

**Prevention:** Always sanitize any dynamic data injected into `<style>` or `<script>` tags. Use a dedicated `sanitize` function that removes or escapes hazardous characters like `\`, `;`, `}`, `]`, and `</style`, and ensure attribute selectors are properly quoted and escaped.
