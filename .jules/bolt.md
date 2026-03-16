# Bolt's Performance Journal

This journal logs critical performance-related learnings from the BrutalizmUI project.

## 2025-05-15 - Initialized Bolt's Journal
**Learning:** Performance optimizations should be measurable, maintainable, and respect the < 50 lines constraint.
**Action:** Follow the 5-step daily process: Profile, Select, Optimize, Verify, Present.

## 2025-05-15 - Optimizing Large Grids with Context and Memo
**Learning:** In large grids (e.g., 40+ items), triggering a re-render of the entire list due to a common state change (like a package manager toggle) can be expensive if items contain complex SVG previews. Using `React.memo` on list items and moving the shared state into a React Context consumed only by the specific leaf component (`ShadcnBtn`) prevents redundant re-renders of the expensive parts of the grid.
**Action:** Split state values and setters into separate contexts (`ValueContext` and `SetterContext`) to maximize stability and prevent the control component (Select) from re-rendering when the value it just set changes.
