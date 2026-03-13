## 2025-05-15 - Optimize Stars grid re-renders
**Learning:** In a list of many complex items (40+), passing a frequently changing top-level state as a prop causes all items to re-render. Moving that state into a Context and memoizing the list items prevents this.
**Action:** Use the CommandContext pattern for shared but leaf-node-only state in large grids. Wrap list items in React.memo to isolate them from parent state changes.
