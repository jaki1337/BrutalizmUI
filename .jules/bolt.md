## 2025-05-15 - Context Provider Memoization

**Learning:** Context values that are objects or arrays should always be memoized with `useMemo` to prevent all consumers from re-rendering on every parent render. This is especially critical for core UI components used throughout the application.

**Action:** Always check context providers for inline object literals and wrap them in `useMemo` with appropriate dependency arrays.
