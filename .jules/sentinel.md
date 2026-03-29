## 2025-05-14 - CSS Injection in ChartStyle

**Vulnerability:** The `ChartStyle` component in `src/components/ui/chart.tsx` was using `dangerouslySetInnerHTML` to inject a dynamic CSS string into a `<style>` tag without sanitization. This allowed for potential CSS injection if the chart `id`, configuration `key`, or `color` values were influenced by unverified input.

**Learning:** `shadcn/ui` chart implementations often use `dangerouslySetInnerHTML` to generate dynamic CSS variables for chart colors. While efficient, this pattern is a vector for CSS injection if the inputs are not strictly controlled. Attackers can use characters like `}` to break out of the rule, or `</style>` to break out of the tag and inject arbitrary HTML/JS.

**Prevention:** Always sanitize inputs that are used within `dangerouslySetInnerHTML`. For CSS specifically, stripping characters like `{`, `}`, `;`, `"`, and `'` and explicitly blocking `</style>` tags provides a robust defense against common injection patterns while maintaining functionality for standard CSS values. Additionally, quoting attribute selectors (e.g., `[data-chart="..."]`) adds a layer of robustness.
