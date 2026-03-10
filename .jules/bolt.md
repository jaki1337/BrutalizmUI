## 2024-05-22 - Non-memoized Context Values

**Learning:** Several core UI components (Carousel, ChartContainer, FormField, FormItem) were passing fresh object literals to their Context Providers on every render. This triggered unnecessary re-renders of all consumer components whenever the parent component updated, even if the actual data remained unchanged.

**Action:** Always wrap Context Provider values in `useMemo`. Ensure that the dependency array includes all variables used within the memoized object. This is a common pattern in the current component library that should be proactively checked and optimized.
