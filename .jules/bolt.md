## 2025-03-24 - Context Splitting and Memoization in Stars Gallery

**Learning:** In a large list (40 items) like the Stars gallery, a single state change at the top level (package manager selection) triggers a full re-render of all 40 cards, even though only the CLI command part actually needs the update.

**Action:** Use the split-context pattern (Value vs Setter) to prevent components that only trigger updates from re-rendering. Combined with `React.memo` on the list items and `useCommandValue` inside the specific child component (`ShadcnBtn`), we ensure that only the components that actually consume the changing value re-render. This keeps the grid interaction smooth even as it scales.
