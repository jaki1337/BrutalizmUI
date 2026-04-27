## 2026-04-27 - Context-Based State Decoupling for Large Component Lists

**Learning:** Managing a high-frequency state (like a UI toggle) at the parent level of a large list (40+ items) causes unnecessary grid-wide re-renders, even with `React.memo`, if the state is passed down as a prop. In this project, switching package managers on the `/stars` page was triggering 40 complex SVG re-renders because the full CLI command was passed as a prop.

**Action:** Decouple list-wide shared state using React Context. Create a provider for the shared value and update logic. Update leaf components to consume the context directly and move list items into memoized components. This reduces re-render impact from O(N) to O(1) for leaf updates.
