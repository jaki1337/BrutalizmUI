# Bolt's Journal - Critical Performance Learnings

## 2025-05-14 - Optimized Re-renders in Large SVG Grids
**Learning:** In React components rendering large lists of complex SVGs (like the StarsGrid), passing shared state (like a package manager selection) directly to each list item causes expensive re-renders of the entire SVG tree, even if only a small text label or button property changes.
**Action:** Use React Context to provide shared state and wrap list items in `React.memo`. This allows the list items to bail out of rendering while specific sub-components (context consumers) update independently.
