## 2025-03-24 - Optimization: Decoupling state from complex renders

**Learning:** In highly repetitive layouts containing complex SVG components (like the 40+ shapes in `/stars`), colocating state that only a small part of each item needs (e.g., the copy command) at the grid level forces a full expensive re-render of every SVG on every state change. Even with React's efficient DOM diffing, the reconciliation of 40+ complex SVG trees is a measurable bottleneck.

**Action:** Used `CommandValueContext` to provide deep state access only to the leaf nodes (`ShadcnBtn`) that actually use the command. Combined this with `React.memo` on the parent card component to skip reconciliation of the static SVG content entirely during package manager transitions.
