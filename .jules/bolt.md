## 2025-05-15 - Optimizing Context Provider Value

**Learning:** When implementing React Context to prevent unnecessary re-renders, ensure the provider's value is wrapped in `useMemo`. Additionally, any functions passed in that value should be wrapped in `useCallback` to maintain stable references, and all dependencies must be correctly included to satisfy linting rules and avoid stale state issues.

**Action:** Always wrap Context Provider values in `useMemo` and include stable function references using `useCallback`.
