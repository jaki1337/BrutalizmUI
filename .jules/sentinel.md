## 2025-05-22 - CSS Injection in Dynamic Chart Styles
**Vulnerability:** The `ChartStyle` component in `src/components/ui/chart.tsx` used `dangerouslySetInnerHTML` to inject a `<style>` tag with user-controllable `id` and `color` values without sanitization. This could lead to XSS by breaking out of the `<style>` tag or CSS injection.
**Learning:** Even when generating CSS programmatically, user-provided inputs like component IDs must be sanitized or escaped. A simple `</style>` string in an input can close the style tag and allow script execution.
**Prevention:** Sanitize all inputs used in `dangerouslySetInnerHTML`. Wrap attribute selectors in quotes and escape them. Restrict keys to safe characters (alphanumeric/hyphen) and strip characters like `;` and `}` from values.
