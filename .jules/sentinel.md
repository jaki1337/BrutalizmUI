## 2025-05-14 - CSS Injection via dangerouslySetInnerHTML in ChartStyle

**Vulnerability:** Potential CSS injection and XSS (via `</style><script>...`) in `ChartStyle` component when interpolating dynamic IDs, config keys, and color values into a `<style>` tag using `dangerouslySetInnerHTML`.

**Learning:** Directly interpolating dynamic data into a `<style>` tag is dangerous if the data is not strictly controlled. Structural characters like `{`, `}`, and `"` can be used to break out of the intended CSS rule and inject malicious styles or even scripts by closing the style tag.

**Prevention:** Always sanitize any dynamic data before interpolating it into a `<style>` tag. A robust approach is to strip all structural CSS characters (`{`, `}`, `<`, `>`, `;`, `"`, `'`). Additionally, using double quotes for attribute selectors (e.g., `[data-chart="..."]`) provides better robustness.
