## 2025-05-15 - Context Value Memoization in UI Components

**Learning:** Non-memoized context values using object literals (e.g., `value={{ config }}`) in core UI components like Carousel, Chart, and Form cause redundant re-renders of all consumer components whenever the provider's parent re-renders, even if the data hasn't changed.

**Action:** Always wrap context values in `useMemo` for any component that provides context, especially for highly reused atomic UI components.
