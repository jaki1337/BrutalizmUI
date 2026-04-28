## 2026-04-28 - Optimized StarsGrid re-renders using Context Splitting and Memoization

**Learning:** In pages with large grids of complex components (like the 40 SVG stars in `/stars`), local state changes in the parent (like package manager selection) can cause expensive re-renders of the entire grid. Even with `memo()`, if props change (like the `command` string being passed down), re-renders still occur. Using Context Splitting (separating value and update function) and moving the shared state into context allows leaf components to subscribe only to what they need, while the grid itself remains stable.

**Action:** Apply context-based state decoupling and memoization for large lists/grids when a subset of children needs to react to a global or parent-level state change that doesn't affect the static structure of the grid.
