## 2025-05-15 - [Optimized Stars Gallery Renders]
**Learning:** In the Stars Gallery, every package manager change was re-rendering all 40 stars and their action buttons because the command state was held in the parent component.
**Action:** Implemented a split-context pattern (ValueContext and SetterContext) for the package manager command and memoized grid items. This ensures only components consuming the command value (ShadcnBtn) re-render when it changes, while other items remain stable.
