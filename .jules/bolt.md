## 2026-03-22 - Context Value Memoization
**Learning:** Providing an object literal directly to a `Context.Provider` causes all consumers to re-render on every parent render because the object identity changes every time.
**Action:** Always wrap context values in `React.useMemo` to stabilize the provider identity and prevent redundant consumer updates.
