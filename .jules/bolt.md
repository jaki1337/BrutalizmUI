## 2025-05-15 - Optimizing Large Grids with Context Split Pattern
**Learning:** In a large grid (e.g., 40+ items), using a single state at the grid level for configuration that only affects a small part of each item (like a CLI command string) causes the entire grid to re-render. Splitting the context into value and setter contexts, and using `React.memo` on the grid items, allows for surgical re-renders.
**Action:** Always prefer split-context patterns and `React.memo` for large lists where interaction only affects specific sub-components.
