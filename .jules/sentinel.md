# Sentinel's Security Journal

## 2025-05-14 - CSS Injection in Chart Component
**Vulnerability:** The `ChartStyle` component in `src/components/ui/chart.tsx` was directly interpolating potentially unsanitized strings from `ChartConfig` (keys and color values) and the chart `id` into a `<style>` tag using `dangerouslySetInnerHTML`.
**Learning:** Even internal-facing components or those using configuration objects can be vectors for CSS injection or XSS if they don't sanitize inputs before rendering into sensitive areas like `<style>` tags.
**Prevention:** Always sanitize any dynamic data that is rendered inside `<style>` or other sensitive tags, even if the data is expected to come from a trusted configuration. Use a robust `sanitizeCSS` utility to strip structural characters like `{`, `}`, `<`, `>`, `;`, `"`, `'`, and `\`. For CSS variables derived from keys, additionally replace spaces with hyphens to ensure valid CSS syntax.
