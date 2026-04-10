## 2025-05-15 - Stars Grid Optimization
**Learning:** In a large grid (40+ items) where each item contains a complex component, a state change in the parent (like a string prefix) causes all items to re-render. Decoupling the dynamic state via Context and memoizing the grid items prevents 40+ redundant re-renders.
**Action:** Use Context for global values consumed by deep children in large lists to avoid parent-triggered waterfall re-renders of the entire list.
