## 2025-05-23 - Context Value Memoization
**Learning:** React context providers create a new object reference on every render if the `value` prop is an inline object. This triggers re-renders in all consumer components, even if the data itself hasn't changed.
**Action:** Always wrap context provider values in `React.useMemo` to ensure stable references and prevent redundant child re-renders.
