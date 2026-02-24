## 2025-05-22 - Optimizing Large Component Lists with Context Tunneling
**Learning:** In a large list (like the Stars gallery), changing a shared state (like the package manager) normally causes the entire list to re-render. Even with React.memo on items, if the changing state is passed as a prop, they will all re-render.
**Action:** Use a combination of React.memo for the list items and a React Context to "tunnel" the frequently changing shared state directly to the leaf components that need it. This allows the memoized parent items (containing expensive SVGs) to skip re-rendering entirely.
