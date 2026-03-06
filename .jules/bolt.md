## 2025-05-15 - Optimizing large grids with Context and Memoization

**Learning:** In pages like `/stars` that render a large number of components (40+ geometric shapes), having a global piece of state that changes frequently (like a package manager selection) can cause expensive re-renders across the entire grid if not isolated.

**Action:** Use a local `Context` to provide the dynamic state only to the components that need it, and wrap the grid items in `React.memo` to skip re-renders when the parent's state changes. Ensure grid items only receive stable or primitive props to maximize memoization effectiveness.
