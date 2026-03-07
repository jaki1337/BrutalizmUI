## 2025-05-15 - Optimizing /stars page re-renders
**Learning:** In pages with many complex SVG components (like the /stars gallery), a top-level state change (e.g., package manager selection) can trigger expensive re-renders for all items. Using a Context Provider to isolate that state and `React.memo` for the items ensures only the components consuming the state re-render.
**Action:** Identify large lists of static or semi-static components and use Context + Memoization to prevent parent re-renders from affecting the entire list.
