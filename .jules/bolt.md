# Bolt's Performance Journal

## 2025-05-15 - Initial Performance Audit
**Learning:** Found that `ChartContainer` and `Carousel` components are passing non-memoized objects to their Context Providers. This causes all consumer components to re-render whenever the parent component re-renders, even if the actual config/state hasn't changed.
**Action:** Use `React.useMemo` for context values to ensure stable identity and prevent unnecessary re-renders.
