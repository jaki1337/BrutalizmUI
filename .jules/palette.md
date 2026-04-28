## 2025-05-15 - [A11y/UX] Tooltips and Screen Reader Redundancy
**Learning:** When using Radix UI Tooltips, the component automatically associates the tooltip content with the trigger using `aria-describedby`. If the trigger also has an `aria-label`, some screen readers might announce both, leading to redundancy.
**Action:** Use `sr-only` text inside the trigger button/link instead of `aria-label` when a Tooltip is also providing a description. This ensures a clean accessible name while the Tooltip handles the extra context.
