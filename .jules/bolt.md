## 2026-03-14 - Memoization of Context Provider Values
**Learning:** Several UI components (Carousel, ChartContainer, FormField, FormItem) were passing object literals directly to Context Providers. In React, this causes all consuming components to re-render on every parent render because the object reference changes, even if the data remains the same.
**Action:** Always wrap Context Provider values in `useMemo` and include an explanatory comment to ensure stable references and prevent unnecessary re-render cascades in the component tree.
