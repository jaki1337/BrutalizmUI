## 2025-05-15 - React Context and Grid Optimization

**Learning:** Providing non-memoized object literals as React Context values triggers re-renders in all consumers whenever the provider's parent re-renders. Additionally, large grids (like the 40 SVGs in the Stars gallery) should deliver dynamic state via targeted context to avoid full grid re-renders on every selection change.

**Action:** Always wrap context values in `useMemo`. Use `React.memo` and targeted context for large component lists where only a small part of the child component needs to update based on shared state.
