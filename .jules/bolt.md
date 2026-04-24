## 2026-04-24 - StarsGrid Re-render Bottleneck
**Learning:** In the `/stars` page gallery, changing the package manager state in the parent `StarsGrid` component triggers a full re-render of all 40 star cards. Each card contains complex SVG geometry, making these mass re-renders expensive.
**Action:** Implement context splitting for the command state and memoize the `StarCard` component. This ensures that only the specific buttons needing the updated command string re-render, while the expensive SVG components remain stable.

## 2026-04-24 - Context Splitting for High-Frequency Updates
**Learning:** Even with `React.memo`, components consuming context will re-render whenever the context value changes. If a context contains both a "frequently changing" value and a "stable" update function, all consumers of the update function will re-render on value changes.
**Action:** Split the context into `CommandContext` (value) and `CommandUpdateContext` (stable function). This allows the package manager selector to remain stable while only the action buttons re-render when the command changes.
