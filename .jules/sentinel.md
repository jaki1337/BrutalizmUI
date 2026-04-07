## 2025-05-14 - CSS Injection in Chart Component
**Vulnerability:** Directly interpolating chart IDs, config keys, and color values into a `<style>` tag via `dangerouslySetInnerHTML` in `src/components/ui/chart.tsx`.
**Learning:** Even when using "internal" props in a component library, dynamic data in `<style>` tags can become an injection vector if those props are ever exposed to user input or external data sources.
**Prevention:** Always sanitize any dynamic data before injecting it into a `<style>` or `<script>` tag. Strip structural characters like `{`, `}`, `;`, and quotes, and block tags like `</style>` to prevent XSS.
