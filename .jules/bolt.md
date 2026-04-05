## 2026-04-05 - Isolate re-renders in large grids with Split-Context and Memoization
**Learning:** In large lists or grids (like the 40+ item Stars gallery), passing dynamic state as props causes the entire list to re-render. Using a Context to provide the dynamic value and wrapping list items in `React.memo` allows re-renders to be isolated to only the leaf components that consume the context.
**Action:** Use Context for dynamic values that affect specific parts of list items, and always memoize the list item components to keep them stable when parent state changes.
