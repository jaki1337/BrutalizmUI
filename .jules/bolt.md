## 2025-01-24 - Optimized re-renders in Stars gallery

**Learning:** Large lists (like the 40-item Stars gallery) can suffer from significant performance degradation when a top-level state change triggers a full re-render of all list items, especially if those items contain complex SVGs or multiple sub-components.

**Action:** Use a combination of React Context and `React.memo` to minimize the scope of re-renders. Delivering state updates directly to the leaf components that need them (via Context) and memoizing the list items prevents unnecessary work for components that don't depend on the changed state.
