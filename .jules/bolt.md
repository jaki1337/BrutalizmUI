## 2025-03-08 - Context-based Render Isolation in Star Grid

**Learning:** In a list-heavy page like /stars, passing global state (like the package manager command) as a prop to every child causes the entire list to re-render whenever that state changes. Even if the children are simple, 40+ components re-rendering unnecessarily adds up. Moving the state into a dedicated React Context and having only the specific leaf components (buttons) consume that context allows React to skip re-rendering the parent list and intermediate containers entirely.

**Action:** When global state is consumed by deeply nested components in a large list, use React Context for direct injection into leaf nodes and wrap list items in `React.memo` to isolate renders.
