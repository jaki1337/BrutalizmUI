## 2025-05-14 - Non-memoized Context Providers in UI components
**Learning:** Several core UI components (Chart, Carousel, Form) were using object literals for Context Provider values. In a component library, this is a significant anti-pattern as it forces all consumers to re-render whenever the provider component re-renders, regardless of whether the context data changed.
**Action:** Audit UI components for `Context.Provider` usage and ensure values are memoized with `useMemo` when they are objects or arrays.
