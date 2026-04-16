# Sentinel Security Journal

## 2025-05-15 - [CSS Injection in Chart Component]
**Vulnerability:** The `ChartStyle` component in `src/components/ui/chart.tsx` was vulnerable to CSS injection because it directly injected unsanitized `id`, configuration keys, and color values into a `<style>` tag via `dangerouslySetInnerHTML`.
**Learning:** Even internal-looking IDs and configuration keys should be treated as untrusted if they can be influenced by external data or dynamic generation. Direct injection into `<style>` tags bypasses React's automatic XSS protection.
**Prevention:** Always sanitize any dynamic content before injecting it into a `<style>` tag. Specifically, strip characters like `{`, `}`, `<`, `>`, `;`, `"`, `'`, and `\` to prevent breaking out of the CSS context or terminating the style tag.
