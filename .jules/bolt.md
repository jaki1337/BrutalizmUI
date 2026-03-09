## 2025-03-24 - Initial Performance Audit
**Learning:** The Stars gallery (/stars) renders 40 geometric SVG shapes. Changes to the package manager state in the parent `StarsGrid` component trigger a full re-render of all 40 cards, including the SVGs and sibling buttons.
**Action:** Use a Context API to isolate the package manager state and `React.memo` to prevent redundant renders of the static SVG components and card structures.
