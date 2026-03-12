## 2025-03-24 - [Tooltip Accessibility and Reliability]
**Learning:** Radix Tooltip components require a `TooltipPrimitive.Portal` to ensure they render above all other elements and avoid being clipped by containers with `overflow: hidden`. Additionally, a small `delayDuration` (e.g., 100ms) prevents tooltips from flickering during rapid mouse movement while remaining responsive.
**Action:** Always wrap `TooltipContent` in a `Portal` and set a sensible default delay in the `TooltipProvider`.
