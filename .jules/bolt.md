## 2024-04-13 - Optimized Stars gallery re-renders
**Learning:** Large lists of components can suffer from significant performance degradation if parent state updates trigger full re-renders of all items. Even if children are memoized, they will re-render if their props change.
**Action:** Use React Context to deliver highly dynamic values (like user selection) to specific deeply nested components, while memoizing the intermediate list items to skip expensive re-renders of static content.
