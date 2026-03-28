## 2025-05-15 - Context Memoization in UI Components
**Learning:** React context providers that pass new object literals as values cause all consuming components to re-render whenever the provider's parent renders, even if the data inside the object is stable. This is a common performance bottleneck in shared UI libraries.
**Action:** Always wrap context provider values in `React.useMemo` when they are objects or arrays, especially in core components like forms, carousels, and charts that may be used in large component trees.
