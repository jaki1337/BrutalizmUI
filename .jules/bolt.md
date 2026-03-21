# Bolt's Performance Journal

## 2025-05-14 - Unmemoized Context Providers Anti-pattern
**Learning:** In this codebase, several core UI components (`FormField`, `FormItem`, `ChartContainer`) were passing object literals directly into Context Providers. This causes all consuming components to re-render whenever the provider's parent re-renders, as a new object reference is created on every render cycle.
**Action:** Always use `React.useMemo` to stabilize context values when they are objects or arrays, ensuring that consumer components only re-render when the actual data changes.
