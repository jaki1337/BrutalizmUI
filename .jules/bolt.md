## 2025-03-05 - Stable Context Providers

**Learning:** Several core UI components (Carousel, ChartContainer, Form) used non-memoized object literals for context providers, triggering unnecessary re-renders in all consumer components on every parent update.

**Action:** Always wrap context value objects in `useMemo` to ensure referential stability, especially in reusable UI components where deep nesting of consumers is common.
