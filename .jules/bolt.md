## 2025-05-14 - Optimized Stars Gallery Re-renders
**Learning:** In large lists (e.g., 40+ items) where each item contains potentially heavy elements like SVGs, updating a shared state in the parent (like a command prefix) causes the entire grid to re-render.
**Action:** Use React Context to tunnel the shared state directly to the components that need it, and wrap the list items in `React.memo` to skip re-renders of the static parts of the card. Remember to memoize the context value to avoid unnecessary consumer updates.
