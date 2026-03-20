## 2025-05-15 - [Skip to Content link]
**Learning:** Adding a "Skip to content" link is a simple yet high-impact accessibility win for keyboard and screen reader users, especially in sites with many navigation links.
**Action:** Always include a Skip to Content link in the root layout that targets a main-content ID on every page. Use `tabIndex={-1}` and `outline-hidden` on the target to ensure programmatic focus works without visual distraction.
